import { buildMetadata } from "@/utils/seo";
import HomeschoolingView from "@/components/homeschooling/HomeschoolingView";
import { HOMESCHOOLING_CA_COPY } from "@/data/copy/homeschooling-ca";

export const metadata = buildMetadata({
  path: "/homeschooling",
  region: "ca",
});

export default function CaHomeschoolingPage() {
  return <HomeschoolingView region="ca" copy={HOMESCHOOLING_CA_COPY} />;
}
