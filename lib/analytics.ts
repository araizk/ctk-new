/**
 * Thin, typed wrapper around gtag.js.
 *
 * Two destinations are configured in `app/layout.tsx`:
 *   - GA4 (G-RRB63EKL29)       reports, funnels, key events
 *   - Google Ads (AW-…)        conversion import for campaign bidding
 *
 * Every call here is a no-op when gtag has not loaded (server render, ad
 * blockers, consent tools), so callers never have to guard.
 */

export const GA4_MEASUREMENT_ID = "G-RRB63EKL29";
export const ADS_CONVERSION_ID = "AW-17577411888";
export const ADS_LEAD_CONVERSION_LABEL = "L_BtCI_VgaYbELCKyL1B";

type GtagFn = (
  command: "event" | "config" | "js" | "set",
  target: string | Date,
  params?: Record<string, unknown>
) => void;

function gtag(): GtagFn | null {
  if (typeof window === "undefined") return null;
  const fn = (window as unknown as { gtag?: GtagFn }).gtag;
  return typeof fn === "function" ? fn : null;
}

/** Send a GA4 event. Safe to call anywhere. */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  gtag()?.("event", name, { send_to: GA4_MEASUREMENT_ID, ...params });
}

/**
 * A qualified lead: someone who submitted the contact form and was not
 * classified as spam, a vendor pitch, or a job application by /api/lead.
 *
 * Fires `generate_lead` into GA4 (mark it as a Key Event in the GA4 admin,
 * see docs/setup/analytics-setup.md) and the matching Google Ads conversion.
 * Call exactly once, on confirmed submit success.
 */
export function trackQualifiedLead(params: {
  topic?: string;
  pagePath?: string;
  /** Estimated pipeline value, used by Ads value-based bidding. */
  value?: number;
}) {
  const send = gtag();
  if (!send) return;

  send("event", "generate_lead", {
    send_to: GA4_MEASUREMENT_ID,
    currency: "USD",
    value: params.value ?? 0,
    lead_topic: params.topic || "unspecified",
    page_path: params.pagePath,
  });

  send("event", "conversion", {
    send_to: `${ADS_CONVERSION_ID}/${ADS_LEAD_CONVERSION_LABEL}`,
    value: params.value ?? 0,
    currency: "USD",
  });
}

/**
 * A form submission that was NOT a buying signal: a vendor pitching services,
 * a job applicant who used the contact form, or a low-confidence submission.
 *
 * Deliberately a separate event so it never inflates `generate_lead`. Do not
 * mark this one as a Key Event.
 */
export function trackUnqualifiedSubmission(params: {
  classification: string;
  pagePath?: string;
}) {
  trackEvent("form_submit_unqualified", {
    classification: params.classification,
    page_path: params.pagePath,
  });
}

/**
 * Someone acting on a job posting. Keeps careers traffic measurable in its own
 * right, and keeps it out of the sales funnel reporting.
 */
export function trackJobApplication(params: { role?: string; method: string }) {
  trackEvent("job_application", {
    job_role: params.role || "general",
    method: params.method,
  });
}
