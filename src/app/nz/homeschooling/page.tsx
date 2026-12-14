import { buildMetadata } from "@/utils/seo";
import HomeschoolingView from "@/components/homeschooling/HomeschoolingView";
import { HOMESCHOOLING_NZ_COPY } from "@/data/copy/homeschooling-nz";

export const metadata = buildMetadata({
  path: "/homeschooling",
  region: "nz",
});

export default function NzHomeschoolingPage() {
  return <HomeschoolingView region="nz" copy={HOMESCHOOLING_NZ_COPY} />;
}
