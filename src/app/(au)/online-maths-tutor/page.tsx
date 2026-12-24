import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/utils/seo";
import TutorHubView from "@/components/subjects/TutorHubView";
import { TUTOR_HUBS } from "@/data/tutor-hubs";

const DATA = TUTOR_HUBS["au-maths"];

export async function generateMetadata(): Promise<Metadata> {
  if (!DATA || DATA.status === "todo") {
    return { robots: { index: false, follow: false } };
  }
  return buildMetadata({
    title: "Online Maths Tutoring Australia | Years 2-10 | TutorExel",
    description: "Live online Maths tutoring in Australia for Years 2 to 10, aligned to the Australian Curriculum with small groups and 1:1 lessons. Book a free assessment.",
    path: "/online-maths-tutor",
    region: "au",
  });
}

export default function AuOnlineMathsTutorPage() {
  if (!DATA || DATA.status === "todo") {
    notFound();
  }
  return <TutorHubView data={DATA} />;
}
