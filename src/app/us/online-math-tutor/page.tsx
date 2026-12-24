import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/utils/seo";
import TutorHubView from "@/components/subjects/TutorHubView";
import { TUTOR_HUBS } from "@/data/tutor-hubs";

const DATA = TUTOR_HUBS["us-math"];

export async function generateMetadata(): Promise<Metadata> {
  if (!DATA || DATA.status === "todo") {
    return { robots: { index: false, follow: false } };
  }
  return buildMetadata({
    title: "Online Math Tutoring USA | Grades 2 to 10 | TutorExel",
    description: "Live online Math tutoring in the USA for Grades 2 to 10, aligned to state standards with small group and 1:1 instruction. Book a free assessment today.",
    path: "/online-math-tutor",
    region: "us",
  });
}

export default function UsOnlineMathTutorPage() {
  if (!DATA || DATA.status === "todo") {
    notFound();
  }
  return <TutorHubView data={DATA} />;
}
