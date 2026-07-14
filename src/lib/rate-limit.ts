/**
 * Basic in-memory rate limiter (fixed window) keyed by client IP.
 *
 * NOTE: This is process-local — fine for a single serverless
 * instance or small deployment, but resets on cold start and is
 * NOT shared across multiple instances. For production-scale
 * protection, replace with an edge/KV-backed limiter (e.g.
 * Vercel KV, Upstash Redis) behind the same `checkRateLimit`
 * function signature so callers don't need to change.
 */

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

const WINDOW_MS = 60_000; // 1 minute window
const MAX_REQUESTS = 5; // 5 submissions per minute per IP, per route

export function checkRateLimit(
  key: string,
  maxRequests: number = MAX_REQUESTS,
  windowMs: number = WINDOW_MS
): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true };
  }

  if (bucket.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((bucket.resetAt - now) / 1000),
    };
  }

  bucket.count += 1;
  return { allowed: true };
}

/** Extracts a best-effort client identifier from standard proxy headers. */
export function getClientKey(request: Request, routeName: string): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ip = forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
  return `${routeName}:${ip}`;
}
