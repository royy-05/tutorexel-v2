import { redis } from "@/lib/admin-redis";

const HOUR_WINDOW_MS = 60 * 60 * 1000;
const DAY_WINDOW_MS = 24 * 60 * 60 * 1000;
const DEFAULT_HOURLY_ROUTE_LIMIT = 3;
const ROUTE_HOURLY_LIMITS: Record<string, number> = {
  enroll: 10,
  "careers-apply": 5,
};
const DAILY_TOTAL_LIMIT = 10;

const memoryRateMap = new Map<string, { count: number; resetAt: number }>();

/**
 * Extracts client IP from the first value of x-forwarded-for, then x-real-ip.
 */
export function getClientIp(headers: Headers): string {
  const xff = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (xff) return xff;
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  return "unknown";
}

function isAllowedHostUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    const host = parsed.hostname.toLowerCase();
    if (host === "tutorexel.com" || host.endsWith(".tutorexel.com")) {
      return true;
    }
    if (
      process.env.NODE_ENV !== "production" &&
      (host === "localhost" || host === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Rejects requests whose Origin or Referer header is present and not from tutorexel.com.
 */
export function checkOriginOrReferer(headers: Headers): {
  ok: boolean;
  error?: string;
} {
  const origin = headers.get("origin");
  if (origin && !isAllowedHostUrl(origin)) {
    return { ok: false, error: "Invalid request origin." };
  }
  const referer = headers.get("referer");
  if (referer && !isAllowedHostUrl(referer)) {
    return { ok: false, error: "Invalid request referer." };
  }
  return { ok: true };
}

/**
 * Validates that phone digits (after stripping +, spaces, dashes, parentheses, dots)
 * are strictly digits between 7 and 15 characters in length.
 */
export function checkPhoneDigits(phone: unknown): {
  ok: boolean;
  error?: string;
} {
  if (typeof phone !== "string") {
    return {
      ok: false,
      error: "Please enter a valid phone number (7 to 15 digits).",
    };
  }
  const stripped = phone.trim().replace(/[+\s\-().]/g, "");
  if (!/^\d{7,15}$/.test(stripped)) {
    return {
      ok: false,
      error: "Please enter a valid phone number (7 to 15 digits).",
    };
  }
  return { ok: true };
}

const EMAIL_PATTERN = /\b[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}\b/gi;
const PROTOCOL_OR_WWW_PATTERN = /(?:https?:\/\/|\bhttps?\b|\bwww\.)/i;
const CLEAR_TLD_DOMAIN_PATTERN =
  /(?:^|[\s(\["'/:])([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.(?:com(?:\.[a-z]{2})?|co\.(?:uk|nz|in|au|za)|org(?:\.[a-z]{2})?|net(?:\.[a-z]{2})?|edu(?:\.[a-z]{2})?|gov(?:\.[a-z]{2})?|info|biz|io|xyz|online|site|shop|club|top|ru|cn|tk|ml|ga|cf|pw|icu|vip|click|link|website|space|store|tech|app|dev|ai|cloud|media|agency)(?:\/[^\s]*)?)(?=$|[\s)\]"'.,;!?])/gi;
const SHORT_PATH_DOMAIN_PATTERN =
  /(?:^|[\s(\["'])\b[a-z0-9-]{1,63}\.[a-z]{2,10}\/[^\s]*/gi;
const URL_COUNT_PATTERN =
  /(?:https?:\/\/[^\s]+|\bwww\.[^\s]+|\b[a-z0-9-]{1,63}\.(?:com(?:\.[a-z]{2})?|co\.(?:uk|nz|in|au|za)|org|net|info|biz|io|xyz|online|site|shop|club|top|ru|cn|tk|ml|ga|cf|pw|ly|gg|to|cc)(?:\/[^\s]*)?)/gi;

function countUrlMatches(text: string): number {
  const withoutEmails = text.replace(EMAIL_PATTERN, " ");
  const matches = withoutEmails.match(URL_COUNT_PATTERN);
  return matches ? matches.length : 0;
}

function hasUrlOrDomain(text: string, allowEmailAddresses: boolean): boolean {
  const candidate = allowEmailAddresses
    ? text.replace(EMAIL_PATTERN, " ")
    : text;

  if (PROTOCOL_OR_WWW_PATTERN.test(candidate)) {
    return true;
  }

  CLEAR_TLD_DOMAIN_PATTERN.lastIndex = 0;
  if (CLEAR_TLD_DOMAIN_PATTERN.test(candidate)) {
    return true;
  }

  SHORT_PATH_DOMAIN_PATTERN.lastIndex = 0;
  if (SHORT_PATH_DOMAIN_PATTERN.test(candidate)) {
    return true;
  }

  return false;
}

/**
 * Conservative server-side spam detection across name and message fields.
 * Flags as spam if name or message contains http/https/www./domain-like patterns,
 * or if message contains more than 1 URL.
 */
export function detectFormSpam(fields: {
  names?: Array<unknown>;
  messages?: Array<unknown>;
}): boolean {
  const names = (fields.names ?? [])
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter(Boolean);

  for (const name of names) {
    if (hasUrlOrDomain(name, false)) {
      return true;
    }
  }

  const messages = (fields.messages ?? [])
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter(Boolean);

  let totalUrlsInMessages = 0;
  for (const msg of messages) {
    if (hasUrlOrDomain(msg, true)) {
      return true;
    }
    totalUrlsInMessages += countUrlMatches(msg);
    if (totalUrlsInMessages > 1) {
      return true;
    }
  }

  return false;
}

function checkMemoryWindow(
  key: string,
  limit: number,
  windowMs: number
): { allowed: boolean; count: number } {
  const now = Date.now();
  if (memoryRateMap.size > 1000) {
    for (const [k, entry] of memoryRateMap) {
      if (now >= entry.resetAt) {
        memoryRateMap.delete(k);
      }
    }
  }

  const existing = memoryRateMap.get(key);
  if (!existing || now >= existing.resetAt) {
    memoryRateMap.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, count: 1 };
  }

  existing.count += 1;
  return {
    allowed: existing.count <= limit,
    count: existing.count,
  };
}

async function incrRedisWindow(key: string, ttlSeconds: number): Promise<number> {
  if (!redis) {
    throw new Error("Redis unavailable");
  }
  const attempts = await redis.incr(key);
  if (attempts === 1) {
    await redis.expire(key, ttlSeconds);
  }
  return attempts;
}

/**
 * Enforces per-route hourly IP limits (10 for enroll, 5 for careers-apply,
 * 3 for contact/free-assessment/mock_test/free-trial/co-curricular) and
 * 10 submissions per IP per day across all forms, using Upstash Redis with an
 * in-memory fallback.
 */
export async function checkFormRateLimit(
  ip: string,
  routeKey: string,
  options?: { hourlyLimit?: number }
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  const hourlyLimit =
    options?.hourlyLimit ?? ROUTE_HOURLY_LIMITS[routeKey] ?? DEFAULT_HOURLY_ROUTE_LIMIT;
  const hourKey = `form:rate:hour:${routeKey}:${ip}`;
  const dayKey = `form:rate:day:${ip}`;

  if (redis) {
    try {
      const [hourCount, dayCount] = await Promise.all([
        incrRedisWindow(hourKey, 3600),
        incrRedisWindow(dayKey, 86400),
      ]);
      if (hourCount > hourlyLimit) {
        return { allowed: false, retryAfterSeconds: 3600 };
      }
      if (dayCount > DAILY_TOTAL_LIMIT) {
        return { allowed: false, retryAfterSeconds: 86400 };
      }
      return { allowed: true, retryAfterSeconds: 0 };
    } catch (err) {
      console.warn(
        "[spam-check] Redis rate limit failed, falling back to in-memory limiter:",
        err
      );
    }
  }

  const hourRes = checkMemoryWindow(hourKey, hourlyLimit, HOUR_WINDOW_MS);
  const dayRes = checkMemoryWindow(dayKey, DAILY_TOTAL_LIMIT, DAY_WINDOW_MS);
  if (!hourRes.allowed) {
    return { allowed: false, retryAfterSeconds: 3600 };
  }
  if (!dayRes.allowed) {
    return { allowed: false, retryAfterSeconds: 86400 };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Verifies Cloudflare Turnstile response when TURNSTILE_SECRET_KEY is configured.
 * Silently skips if the key is unset.
 */
export async function verifyTurnstileToken(
  token: unknown,
  ip: string
): Promise<{ ok: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: true };
  }

  if (typeof token !== "string" || token.trim() === "") {
    return {
      ok: false,
      error: "Please complete the verification check and try again.",
    };
  }

  try {
    const form = new URLSearchParams();
    form.set("secret", secret);
    form.set("response", token.trim());
    if (ip && ip !== "unknown") {
      form.set("remoteip", ip);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: form.toString(),
      }
    );

    if (!res.ok) {
      return {
        ok: false,
        error: "Security verification failed. Please try again.",
      };
    }

    const data = (await res.json()) as { success?: boolean };
    if (!data?.success) {
      return {
        ok: false,
        error: "Security verification failed. Please refresh and try again.",
      };
    }

    return { ok: true };
  } catch (err) {
    console.warn("[spam-check] Turnstile verification request failed:", err);
    return {
      ok: false,
      error: "Unable to verify security check. Please try again.",
    };
  }
}
