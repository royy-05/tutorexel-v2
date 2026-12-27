import crypto from "crypto";

export const MIN_FORM_AGE_MS = 3 * 1000; // 3 seconds
export const MAX_FORM_AGE_MS = 2 * 60 * 60 * 1000; // 2 hours

export interface FormTokenPayload {
  t: number;
  s: string;
}

export function createFormToken(): FormTokenPayload | null {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.trim().length === 0) {
    return null;
  }

  const t = Date.now();
  const s = crypto.createHmac("sha256", secret).update(String(t)).digest("hex");
  return { t, s };
}

export function verifyFormToken(
  tRaw: unknown,
  sRaw: unknown
): { ok: true } | { ok: false; error: string } {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.trim().length === 0) {
    return {
      ok: false,
      error: "Form verification is temporarily unavailable. Please try again later.",
    };
  }

  const t =
    typeof tRaw === "number"
      ? tRaw
      : typeof tRaw === "string" && tRaw.trim() !== ""
        ? Number(tRaw.trim())
        : NaN;

  if (!Number.isFinite(t) || !Number.isInteger(t) || t <= 0) {
    return {
      ok: false,
      error: "Invalid or missing form token. Please refresh the page and try again.",
    };
  }

  if (typeof sRaw !== "string" || !/^[a-f0-9]{64}$/i.test(sRaw.trim())) {
    return {
      ok: false,
      error: "Invalid or missing form token. Please refresh the page and try again.",
    };
  }

  const expectedHex = crypto
    .createHmac("sha256", secret)
    .update(String(t))
    .digest("hex");

  try {
    const provided = Buffer.from(sRaw.trim(), "hex");
    const expected = Buffer.from(expectedHex, "hex");
    if (
      provided.length !== expected.length ||
      !crypto.timingSafeEqual(provided, expected)
    ) {
      return {
        ok: false,
        error: "Invalid form session. Please refresh the page and try again.",
      };
    }
  } catch {
    return {
      ok: false,
      error: "Invalid form session. Please refresh the page and try again.",
    };
  }

  const age = Date.now() - t;
  if (age < MIN_FORM_AGE_MS) {
    return {
      ok: false,
      error: "Please wait a moment before submitting the form.",
    };
  }
  if (age > MAX_FORM_AGE_MS) {
    return {
      ok: false,
      error: "Your form session has expired. Please refresh the page and try again.",
    };
  }

  return { ok: true };
}
