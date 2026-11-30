import { buildMetadata } from "@/utils/seo";
import CookieView from "@/components/cookies/CookieView";

export const metadata = buildMetadata({
  path: "/cookies",
  region: "in",
});

export default function InCookiePage() {
  return <CookieView region="in" />;
}
