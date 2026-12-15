import type { Metadata } from "next";
import NotFoundView from "@/components/shared/NotFoundView";

export const metadata: Metadata = {
  title: "Page Not Found | TutorExel",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: null,
  },
};

export default function NzNotFound() {
  return <NotFoundView region="nz" />;
}
