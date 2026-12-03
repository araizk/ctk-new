/**
 * In-memory sliding-window rate limiter for the public lead endpoint.
 *
 * Scope note: state lives in the Lambda/container instance, so limits apply
 * per warm instance rather than globally. That still stops the common case —
 * a single script hammering the endpoint — because a burst is served by one
 * warm instance. For a hard global limit, move this to Redis or a Supabase
 * table; the call signature here will not change.
 */

type Hit = { count: number; windowStart: number };

const buckets = new Map<string, Hit>();

/** Evict stale buckets so the map cannot grow without bound. */
function sweep(now: number, windowMs: number) {
  if (buckets.size < 5000) return;
  for (const [key, hit] of buckets) {
    if (now - hit.windowStart > windowMs) buckets.delete(key);
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  /** Seconds until the window resets. Sent as Retry-After when blocked. */
  retryAfter: number;
}

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number }
): RateLimitResult {
  const now = Date.now();
  sweep(now, windowMs);

  const hit = buckets.get(key);

  if (!hit || now - hit.windowStart >= windowMs) {
    buckets.set(key, { count: 1, windowStart: now });
    return { allowed: true, remaining: limit - 1, retryAfter: 0 };
  }

  hit.count += 1;
  const retryAfter = Math.ceil((hit.windowStart + windowMs - now) / 1000);

  if (hit.count > limit) {
    return { allowed: false, remaining: 0, retryAfter };
  }
  return { allowed: true, remaining: limit - hit.count, retryAfter };
}

/**
 * Best-effort client IP. Amplify/CloudFront put the real client first in
 * x-forwarded-for; the remaining entries are proxies and must be ignored.
 */
export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip")?.trim() || "unknown";
}
