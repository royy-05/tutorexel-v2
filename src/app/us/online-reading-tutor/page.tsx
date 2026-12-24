import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/utils/seo";
import TutorHubView from "@/components/subjects/TutorHubView";
import { TUTOR_HUBS } from "@/data/tutor-hubs";

const DATA = TUTOR_HUBS["us-reading"];

export async function generateMetadata(): Promise<Metadata> {
  if (!DATA || DATA.status === "todo") {
    return { robots: { index: false, follow: false } };
  }
  return buildMetadata({
    title: "Online Reading Tutoring USA | Grades 2 to 10 | TutorExel",
    description: "Live online reading tutoring in the USA for Grades 2 to 10, building comprehension, vocabulary and writing skills with small classes. Book a free assessment.",
    path: "/online-reading-tutor",
    region: "us",
  });
}

export default function UsOnlineReadingTutorPage() {
  if (!DATA || DATA.status === "todo") {
    notFound();
  }
  return <TutorHubView data={DATA} />;
}
