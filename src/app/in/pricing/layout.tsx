import { buildMetadata } from "@/utils/seo";
import JsonLd from "@/components/seo/JsonLd";
import { createBreadcrumbSchema } from "@/utils/schema";

export const metadata = buildMetadata({
  path: "/pricing",
  region: "in",
});

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/in" },
    { name: "Pricing", url: "https://www.tutorexel.com/in/pricing" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
