import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/utils/seo";
import TutorHubView from "@/components/subjects/TutorHubView";
import { TUTOR_HUBS } from "@/data/tutor-hubs";

const DATA = TUTOR_HUBS["nz-maths"];

export async function generateMetadata(): Promise<Metadata> {
  if (!DATA || DATA.status === "todo") {
    return { robots: { index: false, follow: false } };
  }
  return buildMetadata({
    title: "Online Maths Tutoring NZ | Years 2 to 10 | TutorExel",
    description: "Live online Maths tutoring in New Zealand for Years 2 to 10, aligned to the NZ Curriculum with small groups and 1:1 lessons. Book a free assessment today.",
    path: "/online-maths-tutor",
    region: "nz",
  });
}

export default function NzOnlineMathsTutorPage() {
  if (!DATA || DATA.status === "todo") {
    notFound();
  }
  return <TutorHubView data={DATA} />;
}
