import RootLayoutBase from "@/components/layout/RootLayoutBase";
import { buildMetadata } from "@/utils/seo";

export const metadata = buildMetadata({
  path: "/",
  region: "in",
});

export default function InLayout({ children }: { children: React.ReactNode }) {
  return <RootLayoutBase lang="en-IN">{children}</RootLayoutBase>;
}
