import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { expireWpMemoryCache } from "@/lib/wordpress/client";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get("secret");
  const expectedSecret = process.env.REVALIDATE_SECRET;

  if (!expectedSecret || secret !== expectedSecret) {
    return NextResponse.json(
      { message: "Invalid or missing secret" },
      { status: 401 }
    );
  }

  try {
    // Expire in-memory WP cache while preserving stale fallback on transient errors
    expireWpMemoryCache();
    // Invalidate cached WordPress REST fetch calls tagged with "blog"
    revalidateTag("blog", "max");

    // Invalidate blog listing and single page routes across regions
    const slug = searchParams.get("slug");
    const region = searchParams.get("region")?.toLowerCase();

    if (region === "in") {
      revalidatePath("/in/blog");
      if (slug) {
        revalidatePath(`/in/blog/${slug}`);
      }
    } else if (region === "au") {
      revalidatePath("/blog");
      revalidatePath("/(au)/blog");
      if (slug) {
        revalidatePath(`/blog/${slug}`);
        revalidatePath(`/(au)/blog/${slug}`);
      }
    } else if (region === "us" || region === "ca" || region === "nz") {
      revalidatePath(`/${region}/blog`);
      if (slug) {
        revalidatePath(`/${region}/blog/${slug}`);
      }
    } else {
      revalidatePath("/blog");
      revalidatePath("/(au)/blog");
      revalidatePath("/us/blog");
      revalidatePath("/ca/blog");
      revalidatePath("/nz/blog");
      revalidatePath("/in/blog");
      if (slug) {
        revalidatePath(`/blog/${slug}`);
        revalidatePath(`/(au)/blog/${slug}`);
        revalidatePath(`/us/blog/${slug}`);
        revalidatePath(`/ca/blog/${slug}`);
        revalidatePath(`/nz/blog/${slug}`);
        revalidatePath(`/in/blog/${slug}`);
      }
    }

    return NextResponse.json({
      revalidated: true,
      tag: "blog",
      now: Date.now(),
    });
  } catch (err: any) {
    return NextResponse.json(
      { message: "Error revalidating", error: err?.message || String(err) },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  return GET(request);
}

