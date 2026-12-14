import { buildMetadata } from "@/utils/seo";
import HomeschoolingView from "@/components/homeschooling/HomeschoolingView";
import { HOMESCHOOLING_AU_COPY } from "@/data/copy/homeschooling-au";

export const metadata = buildMetadata({
  path: "/homeschooling",
  region: "au",
});

export default function AuHomeschoolingPage() {
  return <HomeschoolingView region="au" copy={HOMESCHOOLING_AU_COPY} />;
}
