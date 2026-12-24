import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const DEFAULT_WP_HOST = "lavender-rhinoceros-383831.hostingersite.com";
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

function getAllowedWpHosts(): Set<string> {
  const hosts = new Set<string>([DEFAULT_WP_HOST]);
  const wpApiUrl = process.env.WP_API_URL?.trim();
  if (wpApiUrl) {
    try {
      hosts.add(new URL(wpApiUrl).hostname.toLowerCase());
    } catch {
      // Ignore malformed WP_API_URL
    }
  }
  return hosts;
}

/**
 * Proxies WordPress /wp-content/uploads/ images over tutorexel.com so crawlers and
 * social scrapers can fetch og:image and inline images even when the origin host
 * blocks bots in robots.txt.
 */
export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url");
  if (!rawUrl) {
    return new NextResponse("Missing url parameter", { status: 400 });
  }

  let target: URL;
  try {
    target = new URL(rawUrl);
  } catch {
    return new NextResponse("Invalid url parameter", { status: 400 });
  }

  const allowedHosts = getAllowedWpHosts();
  if (
    target.protocol !== "https:" ||
    !allowedHosts.has(target.hostname.toLowerCase()) ||
    !target.pathname.startsWith("/wp-content/uploads/") ||
    target.pathname.includes("..")
  ) {
    return new NextResponse("Invalid or disallowed image URL", { status: 400 });
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);

  try {
    const upstream = await fetch(target.toString(), {
      signal: controller.signal,
      redirect: "manual",
      headers: {
        Accept: "image/avif,image/webp,image/png,image/jpeg,image/*;q=0.8",
      },
    });
    clearTimeout(timer);

    // Do not follow redirects and reject non-2xx responses
    if (upstream.status >= 300 || !upstream.ok) {
      return new NextResponse("Upstream image unavailable", { status: 400 });
    }

    const contentType = (upstream.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    if (!contentType.startsWith("image/")) {
      return new NextResponse("Upstream response is not an image", { status: 400 });
    }

    const contentLengthHeader = upstream.headers.get("content-length");
    if (contentLengthHeader) {
      const declaredSize = Number(contentLengthHeader);
      if (Number.isFinite(declaredSize) && declaredSize > MAX_IMAGE_BYTES) {
        return new NextResponse("Image exceeds 5 MB limit", { status: 400 });
      }
    }

    if (!upstream.body) {
      return new NextResponse("Empty upstream image", { status: 400 });
    }

    const reader = upstream.body.getReader();
    const chunks: Uint8Array[] = [];
    let totalBytes = 0;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > MAX_IMAGE_BYTES) {
          await reader.cancel().catch(() => {});
          return new NextResponse("Image exceeds 5 MB limit", { status: 400 });
        }
        chunks.push(value);
      }
    }

    const combined = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      combined.set(chunk, offset);
      offset += chunk.byteLength;
    }

    return new NextResponse(combined, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000",
        "X-Robots-Tag": "index, follow",
      },
    });
  } catch {
    clearTimeout(timer);
    return new NextResponse("Invalid upstream image request", { status: 400 });
  }
}
