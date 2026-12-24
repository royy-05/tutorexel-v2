import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/utils/seo";
import NaplanYearSkeletonView from "@/components/exam-prep/NaplanYearSkeletonView";
import { NAPLAN_YEAR_PAGES } from "@/data/naplan-year-pages";

const DATA = NAPLAN_YEAR_PAGES["year-9"];

export async function generateMetadata(): Promise<Metadata> {
  if (!DATA || DATA.status === "todo") {
    return { robots: { index: false, follow: false } };
  }
  return buildMetadata({
    title: "Year 9 NAPLAN Preparation Online Australia | TutorExel",
    description: "Online Year 9 NAPLAN preparation in Reading, Writing, Conventions and Numeracy for Australian students with live tutoring. Book a free assessment today.",
    path: "/exam-prep/naplan/year-9",
    region: "au",
  });
}

export default function NaplanYear9Page() {
  if (!DATA || DATA.status === "todo") {
    notFound();
  }
  return <NaplanYearSkeletonView data={DATA} />;
}
