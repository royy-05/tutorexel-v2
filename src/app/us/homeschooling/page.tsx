import { buildMetadata } from "@/utils/seo";
import HomeschoolingView from "@/components/homeschooling/HomeschoolingView";
import { HOMESCHOOLING_US_COPY } from "@/data/copy/homeschooling-us";

export const metadata = buildMetadata({
  path: "/homeschooling",
  region: "us",
});

export default function UsHomeschoolingPage() {
  return <HomeschoolingView region="us" copy={HOMESCHOOLING_US_COPY} />;
}
