import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InClassLandingView from "@/components/subjects/InClassLandingView";
import { IN_CLASS_PAGES_DATA } from "@/data/in-class-pages";
import { buildMetadata } from "@/utils/seo";

export function generateStaticParams() {
  return [2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => ({
    classId: `class-${num}`,
  }));
}

type Props = {
  params: Promise<{ classId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { classId } = await params;
  const classNum = parseInt(classId.replace("class-", ""), 10);
  if (isNaN(classNum) || classNum < 2 || classNum > 10) {
    return {};
  }

  return buildMetadata({
    path: `/subjects/${classId}`,
    region: "in",
  });
}

export default async function InClassLandingPage({ params }: Props) {
  const { classId } = await params;
  const classNum = parseInt(classId.replace("class-", ""), 10);
  if (isNaN(classNum) || classNum < 2 || classNum > 10) {
    notFound();
  }

  const classData = IN_CLASS_PAGES_DATA[classId];
  if (!classData) {
    notFound();
  }

  return <InClassLandingView data={classData} />;
}
