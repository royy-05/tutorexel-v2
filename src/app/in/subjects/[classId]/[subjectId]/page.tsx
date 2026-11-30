import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SubjectDetailView from "@/components/subjects/SubjectDetailView";
import { buildMetadata } from "@/utils/seo";

export function generateStaticParams() {
  const classes = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  const subjects = ["maths", "english", "science"];
  return classes.flatMap((num) =>
    subjects.map((subj) => ({
      classId: `class-${num}`,
      subjectId: subj,
    }))
  );
}

type Props = {
  params: Promise<{ classId: string; subjectId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { classId, subjectId } = await params;
  const classNum = parseInt(classId.replace("class-", ""), 10);
  if (isNaN(classNum) || classNum < 2 || classNum > 10) {
    return {};
  }
  const normSubject = subjectId === "math" ? "maths" : subjectId;
  if (!["maths", "english", "science"].includes(normSubject)) {
    return {};
  }

  return buildMetadata({
    path: `/subjects/${classId}/${normSubject}`,
    region: "in",
  });
}

export default async function InSubjectDetailPage({ params }: Props) {
  const { classId, subjectId } = await params;
  const classNum = parseInt(classId.replace("class-", ""), 10);
  if (isNaN(classNum) || classNum < 2 || classNum > 10) {
    notFound();
  }
  const normSubject = subjectId === "math" ? "maths" : subjectId;
  if (!["maths", "english", "science"].includes(normSubject)) {
    notFound();
  }

  return <SubjectDetailView region="in" />;
}
