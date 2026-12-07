/**
 * Cloudflare Turnstile verification.
 *
 * Inert until both keys are set, following the same pattern as the Calendly
 * embed: the widget does not render and verification is skipped, so deploying
 * this code changes nothing until the keys exist in Amplify.
 *
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY  browser widget
 *   TURNSTILE_SECRET_KEY            server verification
 *
 * Keys: https://dash.cloudflare.com/?to=/:account/turnstile (free).
 */

const VERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function isTurnstileEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

export interface TurnstileResult {
  /** True when the token is valid, or when Turnstile is not configured. */
  ok: boolean;
  skipped: boolean;
  errors?: string[];
}

export async function verifyTurnstile(
  token: string | undefined,
  remoteIp?: string
): Promise<TurnstileResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };

  if (!token) return { ok: false, skipped: false, errors: ["missing-token"] };

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (remoteIp && remoteIp !== "unknown") body.set("remoteip", remoteIp);

    const res = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    const data = (await res.json()) as {
      success?: boolean;
      "error-codes"?: string[];
    };

    return {
      ok: Boolean(data.success),
      skipped: false,
      errors: data["error-codes"],
    };
  } catch (error) {
    // Never let a Cloudflare outage block a real lead: fail open, and log it.
    console.error("Turnstile verification error, failing open:", error);
    return { ok: true, skipped: false, errors: ["verification-unavailable"] };
  }
}
