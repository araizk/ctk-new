# Lead Funnel Setup

This site captures leads through a secure server-side endpoint (`/api/lead`) and
routes them to up to three channels. A lead is considered captured if **any** one
succeeds, so a lead is never silently lost:

1. **HubSpot** — your CRM (contact record, pipeline, auto-reply email, notifications). _Primary._
2. **Supabase `leads` table** — an owned backup copy of every lead.
3. **Discord** — optional instant team ping.

The contact form → posts to `/api/lead` → the endpoint classifies and stores the
submission → the browser fires the conversion **only if the endpoint says the
submission was a genuine lead** → visitor is redirected to `/thank-you` (which
shows the Calendly scheduler).

The conversion deliberately does **not** fire on `/thank-you` itself: that page
cannot tell a buyer from a vendor pitch, and a refresh there would double-count.
See `docs/setup/analytics-setup.md`.

Nothing is exposed to the browser except the public Calendly link. No AWS keys or
webhook URLs ship to the client anymore.

---

## Environment variables

Set these in the **AWS Amplify console → App settings → Environment variables**,
then redeploy. (`NEXT_PUBLIC_*` values must be present at build time.)

| Variable | Required | What it is |
| --- | --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | optional | Supabase project URL. Defaults to the value in `lib/supabase.ts`. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | optional | Supabase anon key. Defaults to the value in `lib/supabase.ts`. |
| `SUPABASE_SERVICE_ROLE_KEY` | optional | Supabase service role key, server only. Defaults to the value in `lib/supabase.ts`. |
| `HUBSPOT_PORTAL_ID` | for HubSpot | Your HubSpot Hub ID (a number). |
| `HUBSPOT_FORM_GUID` | for HubSpot | The ID of the HubSpot form you create. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | for CAPTCHA | Cloudflare Turnstile site key. |
| `TURNSTILE_SECRET_KEY` | for CAPTCHA | Cloudflare Turnstile secret key. |
| `NEXT_PUBLIC_CALENDLY_URL` | for scheduling | Your Calendly/Cal.com scheduling link. |
| `LEADS_DISCORD_WEBHOOK_URL` | optional | Discord webhook for a team ping. |

The `SUPABASE_*` variables are optional because `lib/supabase.ts` carries
working defaults, so Supabase-backed pages (`/careers`, `/blogs`, `/admin`) run
with no env configuration. Setting them in Amplify overrides those defaults,
which is what you do after rotating a key — see `docs/setup/supabase-config.md`.

Until `HUBSPOT_*` are set, HubSpot is skipped. Until `NEXT_PUBLIC_CALENDLY_URL`
is set, the "Book a call" button/embed simply doesn't render. Until the
`TURNSTILE_*` keys are set, the CAPTCHA is skipped and the other spam controls
still apply. So it degrades gracefully, but **set up HubSpot (or the Supabase
table) before going live** so leads are actually captured.

---

## 1. HubSpot (free CRM)

1. Create a free account at <https://www.hubspot.com/> (Free CRM).
2. Go to **Marketing → Forms → Create form → Embedded form → Regular form**.
3. Add exactly these fields (they map to what the site sends):
   - **First name** (`firstname`)
   - **Last name** (`lastname`)
   - **Email** (`email`) — required
   - **Company name** (`company`)
   - **Message** (`message`) — multi-line text
4. **Publish** the form.
5. Get the two IDs:
   - **Portal ID (Hub ID):** shown in the top-right of HubSpot, or under
     **Settings → Account Management → Account Defaults**. It's a number.
   - **Form GUID:** open the form → **Share/Embed** → the embed code contains
     `formId: "xxxxxxxx-xxxx-..."`. That GUID is `HUBSPOT_FORM_GUID`.
6. (Recommended) **Auto-reply to the prospect:** in the form editor →
   **Follow-up → Send follow-up email** → write a "Thanks, we'll reply within 1
   business day" email.
7. (Recommended) **Team notification:** form editor → **Automation/Notifications**
   → send internal notification to your inbox.
8. (Recommended) **Pipeline:** **CRM → Contacts** shows every lead. Use
   **CRM → Deals** to create a pipeline (New → Contacted → Qualified → Proposal →
   Won/Lost) and drag leads across it.

Set `HUBSPOT_PORTAL_ID` and `HUBSPOT_FORM_GUID` in Amplify.

---

## 2. Supabase `leads` table (owned backup)

Run this in the **Supabase SQL editor** so every lead is also stored in your own DB:

```sql
create table if not exists public.leads (
  id         uuid primary key default gen_random_uuid(),
  name       text,
  email      text,
  company    text,
  topic      text,
  message    text,
  source     text,
  created_at timestamptz not null default now()
);

-- Server (service role) writes leads; no public/anon access.
alter table public.leads enable row level security;
```

### Triage columns (run this migration)

`/api/lead` classifies every submission and stores the verdict. Run this once in
the Supabase SQL editor:

```sql
alter table public.leads
  add column if not exists classification          text,
  add column if not exists spam_score              integer,
  add column if not exists classification_reasons  text,
  add column if not exists page_uri                text,
  add column if not exists ip_hash                 text,
  add column if not exists user_agent              text;

create index if not exists leads_classification_idx
  on public.leads (classification, created_at desc);
```

The insert falls back to the original column set if this has not been run yet,
so leads are never dropped because the schema is behind. Until you run it, the
triage fields are simply not recorded.

No env change needed — the server already uses your Supabase service key.
View leads under **Table editor → leads**.

**Count real leads vs. noise:**

```sql
select classification, count(*)
from public.leads
where created_at > now() - interval '90 days'
group by classification
order by count(*) desc;
```

---

## 2b. Spam and qualification controls

`/api/lead` is a public endpoint, so it is protected in layers. All of this is
in `app/api/lead/route.ts` and `lib/lead-classifier.ts`.

| Control | What it stops | Configuration |
| --- | --- | --- |
| Origin check | Cross-site and scripted POSTs | none, edit `ALLOWED_HOSTS` if the domain changes |
| Rate limit | Bursts from one IP (3/10min, 10/hour) | none |
| Honeypot | Bots that fill every field | none |
| Timing gate | Submissions faster than 3 seconds | none |
| Turnstile | Everything else automated | set both Turnstile keys, see §5 |
| Classifier | Vendor pitches and job applications | `lib/lead-classifier.ts` |

### Classification

Every surviving submission is labelled:

- **`lead`** — a genuine enquiry. Stored, sent to HubSpot, and **counted** as a
  conversion (`generate_lead` in GA4 + the Google Ads conversion).
- **`vendor_pitch`** — an agency selling us services. Stored and sent to HubSpot
  with a `[VENDOR PITCH]` prefix, **not counted**.
- **`job_application`** — a candidate who used the contact form instead of
  careers@. Stored and forwarded with a prefix, **not counted**.
- **`spam`** — discarded entirely. The browser still gets a normal-looking
  success response so bots cannot learn which control caught them.

Only `spam` is ever thrown away, and only on high confidence. A vendor pitch or
a misfiled application still reaches you, because a keyword must never be able
to silently destroy a real enquiry.

To tune the phrases, edit `VENDOR_PITCH_PATTERNS` / `JOB_APPLICATION_PATTERNS`
in `lib/lead-classifier.ts` and run the regression test:

```bash
npm run test:leads
```

Add any real lead that was misclassified to that test file first, so it can
never regress.

---

## 3. Calendly (scheduling)

1. Create a free account at <https://calendly.com/> (or Cal.com).
2. Create an event type, e.g. **"30-min Intro Call"**.
3. Copy its scheduling link, e.g. `https://calendly.com/codetokloud/30min`.
4. Set `NEXT_PUBLIC_CALENDLY_URL` to that link in Amplify and redeploy.

The link then appears as a "Book a call" button on the contact page and as an
embedded scheduler on `/thank-you`.

---

## 4. Optional: Discord ping

Keep your existing Discord webhook (or make a new one in **Server Settings →
Integrations → Webhooks**) and set `LEADS_DISCORD_WEBHOOK_URL`. You'll get an
embed for every new lead.

---

## 5. Cloudflare Turnstile (spam protection)

Free, privacy-friendly, and usually invisible to real users.

1. Go to <https://dash.cloudflare.com/?to=/:account/turnstile> and add a site.
2. Domain: `codetokloud.com`. Widget mode: **Managed**.
3. Copy the **Site Key** and **Secret Key**.
4. In Amplify set:
   - `NEXT_PUBLIC_TURNSTILE_SITE_KEY` — the site key
   - `TURNSTILE_SECRET_KEY` — the secret key
5. Redeploy.

Until both are set the widget does not render and verification is skipped, so
the form keeps working exactly as before. If Cloudflare is unreachable at
submit time, verification **fails open** and the lead is still accepted — an
outage must never cost a real enquiry.

---

## Testing

1. Set the env vars in Amplify and redeploy (or add them to a local `.env.local`
   and run `npm run dev`).
2. Submit the contact form with a test email.
3. Confirm: you land on `/thank-you`, the lead appears in HubSpot Contacts, a row
   appears in the Supabase `leads` table, and (if configured) a Discord message
   arrives.
