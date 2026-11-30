import { buildMetadata } from "@/utils/seo";
import { getOrganizationSchema } from "@/utils/schema";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import YearLevels from "@/components/home/YearLevels";
import "@/app/(au)/subjects/subjects.css";
import Testimonials from "@/components/home/Testimonials";
import Pricing from "@/components/home/Pricing";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";

export const metadata = buildMetadata({
  path: "/",
  region: "in",
});

export default function HomePage() {
  const organizationSchema = getOrganizationSchema("in");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Hero region="in" />
      <YearLevels region="in" />
      <HowItWorks region="in" />
      {/* needs verified India testimonials */}
      {/* <Testimonials region="in" /> */}
      <Pricing region="in" />
      <FAQ region="in" />
      <CTA region="in" />
    </>
  );
}
