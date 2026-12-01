import { safeRedisGet } from "@/lib/admin-redis";
import { DEFAULT_LLMS_TXT } from "@/lib/seo-defaults";
import { isRegionPublic } from "@/data/regions";

export const dynamic = "force-dynamic";

function stripIndiaFromLlmsTxt(text: string): string {
  if (isRegionPublic("in")) return text;
  return text
    .replace(/^## India[\s\S]*?(?=^## |\Z)/gm, "")
    .split(/\r?\n/)
    .filter((line) => !/https?:\/\/[^)\s]+\/in(?:\/|\b)|\bIndia\b/i.test(line))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trimEnd() + "\n";
}

export async function GET() {
  const content = await safeRedisGet<string>("seo:llms:current", DEFAULT_LLMS_TXT);

  return new Response(stripIndiaFromLlmsTxt(content || DEFAULT_LLMS_TXT), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=86400",
    },
  });
}
