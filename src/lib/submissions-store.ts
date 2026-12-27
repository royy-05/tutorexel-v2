/**
 * Form Submissions — KV store persistence.
 *
 * Persistence strategy:
 *   1. Primary: Upstash / Vercel KV REST store (KV_REST_API_URL + KV_REST_API_TOKEN
 *      or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN).
 *      Matches the pattern used in geo-store.ts and persists across Vercel serverless invocations.
 *   2. Fallback: In-memory store (initialized from local submissions.json if present),
 *      with no serverless disk writes that would fail with EROFS on Vercel.
 */

export type SubmissionType =
  | "free-trial"
  | "contact"
  | "enroll"
  | "enrol"
  | "free-assessment"
  | "free_assessment"
  | "mock_test"
  | "careers"
  | "co-curricular"
  | "calendly";

export interface Submission {
  id: string;
  type: SubmissionType;
  timestamp: string;
  trashedAt?: string;
  page_url?: string;
  region?: string;
  first_landing_page?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  gclid?: string;
  device?: string;
  is_test?: boolean;
  is_spam?: boolean;
  data: Record<string, string | number | boolean | null | undefined>;
}

export interface SubmissionAttributionInput {
  page_url?: unknown;
  region?: unknown;
  first_landing_page?: unknown;
  referrer?: unknown;
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  gclid?: unknown;
  device?: unknown;
}

const VALID_REGIONS = new Set(["au", "us", "ca", "nz", "in"]);
const VALID_DEVICES = new Set(["mobile", "tablet", "desktop"]);

function clampString(val: unknown, maxLen: number): string | undefined {
  if (typeof val !== "string") return undefined;
  const trimmed = val.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

export function sanitizeAttributionInput(
  raw: Record<string, unknown> | null | undefined,
  fallbackRegion = "au",
  fallbackPageUrl?: string
): {
  page_url?: string;
  region: string;
  first_landing_page?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  gclid?: string;
  device?: string;
} {
  const src = raw || {};
  const rawRegion = clampString(src.region, 10)?.toLowerCase();
  const region = rawRegion && VALID_REGIONS.has(rawRegion)
    ? rawRegion
    : VALID_REGIONS.has(fallbackRegion.toLowerCase())
      ? fallbackRegion.toLowerCase()
      : "au";

  const rawDevice = clampString(src.device, 32)?.toLowerCase();
  const device = rawDevice && VALID_DEVICES.has(rawDevice) ? rawDevice : undefined;

  return {
    page_url: clampString(src.page_url, 500) || (fallbackPageUrl ? fallbackPageUrl.slice(0, 500) : undefined),
    region,
    first_landing_page: clampString(src.first_landing_page, 300),
    referrer: clampString(src.referrer, 500),
    utm_source: clampString(src.utm_source, 150),
    utm_medium: clampString(src.utm_medium, 150),
    utm_campaign: clampString(src.utm_campaign, 150),
    gclid: clampString(src.gclid, 200),
    device,
  };
}

export function computeIsTest(
  data: Record<string, string | number | boolean | null | undefined>
): boolean {
  const nameCandidates = [data.parentName, data.fullName, data.name, data.studentName]
    .filter((v): v is string => typeof v === "string");

  if (nameCandidates.some((n) => /\btest\b/i.test(n))) {
    return true;
  }

  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  if (!email) return false;
  if (email.includes("test")) return true;

  const atIndex = email.lastIndexOf("@");
  if (atIndex === -1) return false;
  const domain = email.slice(atIndex + 1);

  const testDomains = new Set<string>(["example.com"]);
  const envDomains = process.env.TEST_EMAIL_DOMAINS || "";
  for (const rawDomain of envDomains.split(",")) {
    const cleaned = rawDomain.trim().toLowerCase();
    if (cleaned) testDomains.add(cleaned);
  }

  return testDomains.has(domain);
}

export const SUBMISSIONS_KV_KEY = "submissions";
const TRASH_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

// ─── KV (Upstash Redis REST) helpers (matching geo-store pattern) ─────────────
const getKvUrl = () =>
  process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL ?? "";
const getKvToken = () =>
  process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? "";

export function hasKV(): boolean {
  return !!(getKvUrl() && getKvToken());
}

async function kvGet(): Promise<Submission[] | null> {
  const url = getKvUrl();
  const token = getKvToken();
  if (!url || !token) return null;

  const res = await fetch(`${url}/get/${SUBMISSIONS_KV_KEY}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`KV get failed (HTTP ${res.status})`);
  const data = (await res.json()) as { result: unknown };
  if (!data || data.result === null || data.result === undefined) return null;
  if (typeof data.result === "string") {
    try {
      return JSON.parse(data.result) as Submission[];
    } catch {
      return [];
    }
  }
  if (Array.isArray(data.result)) {
    return data.result as Submission[];
  }
  return null;
}

async function kvSet(list: Submission[]): Promise<void> {
  const url = getKvUrl();
  const token = getKvToken();
  if (!url || !token) {
    throw new Error(
      "KV store not configured. Set KV_REST_API_URL and KV_REST_API_TOKEN."
    );
  }

  const res = await fetch(`${url}/set/${SUBMISSIONS_KV_KEY}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(list),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`KV set failed (HTTP ${res.status})`);
}

// ─── Concurrency lock (in-process mutex matching coupons-store pattern) ───────
let writeChain: Promise<unknown> = Promise.resolve();

function withWriteLock<T>(fn: () => Promise<T>): Promise<T> {
  const next = writeChain.then(fn, fn);
  writeChain = next.catch(() => undefined);
  return next;
}

// ─── Local fallback seed (read-only, never writes to disk) ───────────────────
async function loadLocalSeed(): Promise<Submission[]> {
  try {
    const { readFile } = await import("fs/promises");
    const { join } = await import("path");
    const file = join(process.cwd(), "submissions.json");
    const raw = await readFile(file, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Submission[]) : [];
  } catch {
    return [];
  }
}

let memoryStore: Submission[] | null = null;

async function read(): Promise<Submission[]> {
  if (hasKV()) {
    try {
      const stored = await kvGet();
      if (stored !== null) return stored;

      // KV key does not exist yet: check for local seed to migrate
      const seed = await loadLocalSeed();
      if (seed.length > 0) {
        await kvSet(seed).catch(() => {});
      }
      return seed;
    } catch (err) {
      console.error("[submissions-store] Failed to read from KV:", err);
    }
  }

  // In-memory fallback (when KV is not configured)
  if (memoryStore === null) {
    memoryStore = await loadLocalSeed();
  }
  return memoryStore;
}

async function write(list: Submission[]): Promise<void> {
  if (hasKV()) {
    await kvSet(list);
    return;
  }
  memoryStore = list;
}

export function purgeExpired(list: Submission[]): Submission[] {
  const now = Date.now();
  return list.filter(
    (s) => !s.trashedAt || now - new Date(s.trashedAt).getTime() < TRASH_TTL_MS
  );
}

// ─── Public Store API ────────────────────────────────────────────────────────
export async function logSubmission(
  type: SubmissionType,
  data: Record<string, string | number | boolean | null | undefined>,
  attribution?: SubmissionAttributionInput,
  options?: { isSpam?: boolean }
): Promise<Submission> {
  return withWriteLock(async () => {
    const list = purgeExpired(await read());
    const fallbackRegion =
      typeof data.region === "string" && data.region ? data.region : "au";
    const normalizedAttr = sanitizeAttributionInput(
      {
        ...(data as Record<string, unknown>),
        ...(attribution as Record<string, unknown>),
      },
      fallbackRegion
    );
    const isTest = computeIsTest(data);

    const entry: Submission = {
      id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      type,
      timestamp: new Date().toISOString(),
      ...normalizedAttr,
      is_test: isTest,
      ...(options?.isSpam ? { is_spam: true } : {}),
      data,
    };
    list.unshift(entry);
    await write(list);
    return entry;
  });
}

export async function getAllSubmissions(): Promise<Submission[]> {
  const list = purgeExpired(await read());
  return list.filter((s) => !s.trashedAt);
}

export async function getTrashedSubmissions(): Promise<Submission[]> {
  const list = purgeExpired(await read());
  return list.filter((s) => !!s.trashedAt);
}

export async function trashSubmission(id: string): Promise<boolean> {
  return withWriteLock(async () => {
    const list = await read();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    list[idx].trashedAt = new Date().toISOString();
    await write(list);
    return true;
  });
}

export async function restoreSubmission(id: string): Promise<boolean> {
  return withWriteLock(async () => {
    const list = await read();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    delete list[idx].trashedAt;
    await write(list);
    return true;
  });
}

export async function setSubmissionSpam(
  id: string,
  isSpam: boolean
): Promise<boolean> {
  return withWriteLock(async () => {
    const list = await read();
    const idx = list.findIndex((s) => s.id === id);
    if (idx === -1) return false;
    if (isSpam) {
      list[idx].is_spam = true;
    } else {
      delete list[idx].is_spam;
    }
    await write(list);
    return true;
  });
}

export async function permanentDeleteSubmission(id: string): Promise<boolean> {
  return withWriteLock(async () => {
    const list = await read();
    const filtered = list.filter((s) => s.id !== id);
    if (filtered.length === list.length) return false;
    await write(filtered);
    return true;
  });
}

export async function emptyTrash(): Promise<number> {
  return withWriteLock(async () => {
    const list = await read();
    const active = list.filter((s) => !s.trashedAt);
    const removed = list.length - active.length;
    await write(active);
    return removed;
  });
}

export async function deleteSubmission(id: string): Promise<boolean> {
  return trashSubmission(id);
}
