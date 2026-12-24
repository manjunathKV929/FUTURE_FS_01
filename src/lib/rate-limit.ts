export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const DEFAULT_CONFIG: RateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5,
};

const MAX_TRACKED_KEYS = 5000;
const requestTimestamps = new Map<string, number[]>();

/**
 * Sliding-window in-memory rate limiter keyed by client identifier.
 * Note: In serverless environments, each warm instance keeps its own window;
 * pair with provider quotas/WAF for distributed enforcement.
 */
export function checkRateLimit(
  key: string,
  now: number = Date.now(),
  config: RateLimitConfig = DEFAULT_CONFIG
): RateLimitResult {
  const windowStart = now - config.windowMs;
  const existing = requestTimestamps.get(key) ?? [];
  const active = existing.filter((timestamp) => timestamp > windowStart);

  if (active.length >= config.maxRequests) {
    const oldestActive = active[0] ?? now;
    const retryAfterMs = Math.max(0, oldestActive + config.windowMs - now);
    requestTimestamps.set(key, active);

    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil(retryAfterMs / 1000)),
    };
  }

  active.push(now);

  // Evict stale entries if map grows beyond bounded capacity.
  if (requestTimestamps.size >= MAX_TRACKED_KEYS && !requestTimestamps.has(key)) {
    for (const [trackedKey, timestamps] of requestTimestamps.entries()) {
      const stillActive = timestamps.some((ts) => ts > windowStart);
      if (!stillActive) {
        requestTimestamps.delete(trackedKey);
      }
      if (requestTimestamps.size < MAX_TRACKED_KEYS) {
        break;
      }
    }
  }

  requestTimestamps.set(key, active);

  return {
    allowed: true,
    remaining: Math.max(0, config.maxRequests - active.length),
    retryAfterSeconds: 0,
  };
}

/**
 * Extracts a normalized client identifier from standard proxy headers.
 */
export function getClientIdentifier(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) {
      return firstIp;
    }
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp;
  }

  return "unknown-client";
}

export function resetRateLimitStore(): void {
  requestTimestamps.clear();
}
