import { NextResponse } from "next/server";
import { createFormToken } from "@/lib/form-token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const token = createFormToken();
  if (!token) {
    return NextResponse.json(
      { error: "Form token signing is not configured." },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      }
    );
  }

  return NextResponse.json(token, {
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
