import type { Metadata } from "next";
import RootLayoutBase from "@/components/layout/RootLayoutBase";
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

export default function RootNotFound() {
  return (
    <RootLayoutBase lang="en-AU">
      <NotFoundView />
    </RootLayoutBase>
  );
}
