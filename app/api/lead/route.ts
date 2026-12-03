import { createHash } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase";
import { classifyLead, type LeadClassification } from "@/lib/lead-classifier";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";

/**
 * Server-side lead intake. Runs on the server so no API keys or webhook URLs are
 * exposed to the browser.
 *
 * Abuse controls, in the order they run:
 *   1. Origin check      rejects cross-site POSTs
 *   2. Rate limit        per client IP, burst + hourly
 *   3. Honeypot          a hidden field bots fill in and humans cannot see
 *   4. Timing gate       rejects submissions faster than a human can type
 *   5. Turnstile         optional CAPTCHA, inert until keys are configured
 *   6. Classification    lead / vendor_pitch / job_application / spam
 *
 * Only `spam` is discarded. Vendor pitches and job applications are still
 * stored and forwarded (labelled), because a keyword must never be able to
 * silently destroy a real enquiry. They are simply not counted as leads.
 *
 * A surviving submission is captured through up to three channels and is
 * considered successful if ANY of them accepts it, so a lead is never lost:
 *   1. HubSpot (primary CRM, pipeline, auto-reply, notifications)
 *   2. Supabase `leads` table (owned backup)
 *   3. Discord webhook (optional team ping)
 *
 * Configure via env vars, see docs/setup/leads-funnel-setup.md.
 */

// Portal ID + Form GUID are not secrets (they ship in HubSpot's public embed
// code), so we default to the live values and let env override them. This means
// HubSpot lead capture works on deploy without any extra env configuration.
// Account is on the na2 data center; api.hsforms.com is verified to accept it.
const HUBSPOT_PORTAL_ID = process.env.HUBSPOT_PORTAL_ID || "246687213";
const HUBSPOT_FORM_GUID =
  process.env.HUBSPOT_FORM_GUID || "d7cd96dc-7cbb-40a2-8171-629f7c09db38";
const LEADS_DISCORD_WEBHOOK_URL = process.env.LEADS_DISCORD_WEBHOOK_URL;

/** Hosts allowed to POST here. Anything else is a cross-site submission. */
const ALLOWED_HOSTS = [
  "codetokloud.com",
  "www.codetokloud.com",
  "localhost:3000",
  "127.0.0.1:3000",
];

/** A human needs at least this long to fill the form in. */
const MIN_FILL_MS = 3000;
/** Older than this and the page was left open overnight, or the value is fake. */
const MAX_FILL_MS = 12 * 60 * 60 * 1000;

// Deliberately not tighter: a real person who mistypes their email, gets a
// validation error, and retries can legitimately spend 3 requests before
// succeeding. These limits stop scripted abuse without punishing that.
const BURST_LIMIT = { limit: 6, windowMs: 10 * 60 * 1000 };
const HOURLY_LIMIT = { limit: 15, windowMs: 60 * 60 * 1000 };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@,]+\.[a-z]{2,}$/i;

interface LeadBody {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
  topic?: string;
  pageUri?: string;
  /** Honeypot. Hidden from humans, so any value means a bot. */
  website?: string;
  /** Epoch ms captured when the form mounted, for the timing gate. */
  formLoadedAt?: number;
  /** Cloudflare Turnstile token, when the widget is configured. */
  turnstileToken?: string;
}

type ChannelResult = { ok: boolean; skipped?: boolean };

interface EnrichedLead extends LeadBody {
  classification: LeadClassification;
  spamScore: number;
  reasons: string[];
}

/** Human-readable prefix so non-leads are obvious wherever they land. */
function classificationLabel(classification: LeadClassification): string {
  switch (classification) {
    case "vendor_pitch":
      return "[VENDOR PITCH — not a sales lead]";
    case "job_application":
      return "[JOB APPLICATION — route to careers@codetokloud.com]";
    default:
      return "";
  }
}

/** Submit the lead to a HubSpot form (creates/updates the contact in the CRM). */
async function submitToHubSpot(lead: EnrichedLead): Promise<ChannelResult> {
  if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_GUID) return { ok: false, skipped: true };

  const parts = (lead.name || "").trim().split(/\s+/);
  const firstname = parts[0] || "";
  const lastname = parts.slice(1).join(" ");

  const label = classificationLabel(lead.classification);
  const message = [
    label,
    lead.topic ? `[Interested in: ${lead.topic}]` : "",
    lead.message || "",
  ]
    .filter(Boolean)
    .join("\n\n");

  try {
    const res = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_GUID}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: [
            { name: "email", value: lead.email || "" },
            { name: "firstname", value: firstname },
            { name: "lastname", value: lastname },
            { name: "company", value: lead.company || "" },
            { name: "message", value: message },
          ],
          context: {
            pageUri: lead.pageUri || "https://codetokloud.com/contact",
            pageName: "Contact, CodetoKloud",
          },
        }),
      }
    );

    if (!res.ok) {
      const text = await res.text();
      console.error("HubSpot submit failed:", res.status, text);
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("HubSpot submit error:", error);
    return { ok: false };
  }
}

/**
 * Best-effort backup of the lead into a Supabase `leads` table.
 *
 * The triage columns (classification, spam_score, …) are added by the
 * migration in docs/setup/leads-funnel-setup.md. Until that migration is run
 * the insert falls back to the original column set, so this never drops a lead
 * just because the schema is behind.
 */
async function backupToSupabase(
  lead: EnrichedLead,
  meta: { ipHash: string; userAgent: string }
): Promise<ChannelResult> {
  const base = {
    name: lead.name || null,
    email: lead.email || null,
    company: lead.company || null,
    topic: lead.topic || null,
    message: lead.message || null,
    source: "website_contact_form",
  };

  const enriched = {
    ...base,
    classification: lead.classification,
    spam_score: lead.spamScore,
    classification_reasons: lead.reasons.join("; ") || null,
    page_uri: lead.pageUri || null,
    ip_hash: meta.ipHash,
    user_agent: meta.userAgent || null,
  };

  try {
    const supabase = createServerClient();

    const { error } = await supabase.from("leads").insert([enriched]);
    if (!error) return { ok: true };

    console.warn(
      "Supabase enriched insert failed, retrying with base columns:",
      error.message
    );

    const { error: fallbackError } = await supabase.from("leads").insert([base]);
    if (fallbackError) {
      console.error("Supabase lead backup failed:", fallbackError.message);
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("Supabase lead backup error:", error);
    return { ok: false };
  }
}

/** Optional Discord ping so the team is notified instantly. */
async function notifyDiscord(lead: EnrichedLead): Promise<ChannelResult> {
  if (!LEADS_DISCORD_WEBHOOK_URL) return { ok: false, skipped: true };

  // Green for a real lead, amber for anything we are not counting.
  const color = lead.classification === "lead" ? 0x152f27 : 0xb7791f;
  const title =
    lead.classification === "lead"
      ? "🎯 New lead from codetokloud.com"
      : `⚠️ ${lead.classification.replace("_", " ")} from codetokloud.com`;

  try {
    const res = await fetch(LEADS_DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        embeds: [
          {
            title,
            color,
            fields: [
              { name: "Name", value: lead.name || "—", inline: true },
              { name: "Email", value: lead.email || "—", inline: true },
              { name: "Company", value: lead.company || "—", inline: true },
              { name: "Interested in", value: lead.topic || "—", inline: true },
              { name: "Classified as", value: lead.classification, inline: true },
              { name: "Page", value: lead.pageUri || "—", inline: false },
              { name: "Message", value: (lead.message || "—").slice(0, 1000), inline: false },
              ...(lead.reasons.length
                ? [{ name: "Signals", value: lead.reasons.join("; ").slice(0, 1000), inline: false }]
                : []),
            ],
          },
        ],
      }),
    });
    if (!res.ok) {
      console.error("Discord notify failed:", res.status);
      return { ok: false };
    }
    return { ok: true };
  } catch (error) {
    console.error("Discord notify error:", error);
    return { ok: false };
  }
}

/** Same-origin check. Browsers always send one of these on a fetch POST. */
function hasAllowedOrigin(request: NextRequest): boolean {
  const raw = request.headers.get("origin") || request.headers.get("referer");
  if (!raw) return false;
  try {
    return ALLOWED_HOSTS.includes(new URL(raw).host);
  } catch {
    return false;
  }
}

/**
 * Accepted-but-ignored. Bots are told the same thing as humans so they do not
 * learn which signal tripped them and start tuning around it.
 */
function silentAccept(reason: string, detail?: unknown) {
  console.warn("Lead rejected:", reason, detail ?? "");
  return NextResponse.json({ ok: true, qualified: false, classification: "spam" });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadBody;

    if (!hasAllowedOrigin(request)) {
      return silentAccept("disallowed origin", request.headers.get("origin"));
    }

    const ip = clientIp(request.headers);
    const ipHash = createHash("sha256").update(ip).digest("hex").slice(0, 32);

    const burst = rateLimit(`lead:burst:${ip}`, BURST_LIMIT);
    const hourly = rateLimit(`lead:hourly:${ip}`, HOURLY_LIMIT);
    if (!burst.allowed || !hourly.allowed) {
      const retryAfter = Math.max(burst.retryAfter, hourly.retryAfter);
      console.warn("Lead rate limited:", ipHash);
      return NextResponse.json(
        { error: "Too many submissions. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(retryAfter) } }
      );
    }

    // Honeypot: the field is hidden from humans, so any content means a bot.
    if (body.website && body.website.trim() !== "") {
      return silentAccept("honeypot filled");
    }

    // Timing gate.
    if (typeof body.formLoadedAt === "number" && body.formLoadedAt > 0) {
      const elapsed = Date.now() - body.formLoadedAt;
      if (elapsed < MIN_FILL_MS) {
        return silentAccept("submitted too fast", `${elapsed}ms`);
      }
      if (elapsed > MAX_FILL_MS) {
        return silentAccept("stale form timestamp", `${elapsed}ms`);
      }
    }

    // Required fields, with a real format check on the email.
    const name = (body.name || "").trim();
    const email = (body.email || "").trim();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }
    if (!EMAIL_PATTERN.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (name.length > 120 || (body.message || "").length > 5000) {
      return silentAccept("field length out of range");
    }

    // A *forged* token is a bot and is dropped. A *missing* token usually means
    // the Cloudflare script was blocked by an ad blocker or a corporate proxy,
    // which happens to real people. Dropping those would silently destroy real
    // enquiries, so they are kept and forwarded but never counted as a lead.
    const turnstile = await verifyTurnstile(body.turnstileToken, ip);
    const captchaMissing =
      !turnstile.ok && turnstile.errors?.includes("missing-token") === true;

    if (!turnstile.ok && !captchaMissing) {
      return silentAccept("turnstile failed", turnstile.errors);
    }

    const verdict = classifyLead({ name, email, company: body.company, message: body.message, topic: body.topic });

    if (verdict.classification === "spam") {
      return silentAccept("classified as spam", verdict.reasons);
    }

    if (captchaMissing) {
      verdict.reasons.push("verification check not completed");
    }
    const qualified = verdict.qualified && !captchaMissing;

    const lead: EnrichedLead = {
      ...body,
      name,
      email,
      classification: verdict.classification,
      spamScore: verdict.score,
      reasons: verdict.reasons,
    };

    const [hubspot, backup, discord] = await Promise.all([
      submitToHubSpot(lead),
      backupToSupabase(lead, {
        ipHash,
        userAgent: request.headers.get("user-agent") || "",
      }),
      notifyDiscord(lead),
    ]);

    // Success if the lead landed in at least one channel.
    if (hubspot.ok || backup.ok || discord.ok) {
      return NextResponse.json({
        ok: true,
        // Drives whether the browser fires `generate_lead`, so the reported
        // lead count only ever counts genuine, verified buying enquiries.
        qualified,
        classification: captchaMissing ? "unverified" : verdict.classification,
      });
    }

    console.error("Lead not captured by any channel", { hubspot, backup, discord });
    return NextResponse.json(
      {
        error:
          "We couldn't submit your request right now. Please email info@codetokloud.com.",
      },
      { status: 502 }
    );
  } catch (error) {
    console.error("Lead route error:", error);
    return NextResponse.json(
      { error: "Unexpected error. Please email info@codetokloud.com." },
      { status: 500 }
    );
  }
}
