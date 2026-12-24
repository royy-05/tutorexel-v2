import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/utils/seo";
import TutorHubView from "@/components/subjects/TutorHubView";
import { TUTOR_HUBS } from "@/data/tutor-hubs";

const DATA = TUTOR_HUBS["au-english"];

export async function generateMetadata(): Promise<Metadata> {
  if (!DATA || DATA.status === "todo") {
    return { robots: { index: false, follow: false } };
  }
  return buildMetadata({
    title: "Online English Tutoring Australia | Years 2-10 | TutorExel",
    description: "Live online English tutoring in Australia for Years 2 to 10, covering reading, writing and grammar with qualified educators. Book a free assessment today.",
    path: "/online-english-tutor",
    region: "au",
  });
}

export default function AuOnlineEnglishTutorPage() {
  if (!DATA || DATA.status === "todo") {
    notFound();
  }
  return <TutorHubView data={DATA} />;
}
