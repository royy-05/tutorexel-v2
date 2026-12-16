import type { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { getPostsByRegion } from "@/lib/blog-data";
import BlogListView from "@/components/blog/BlogListView";
import JsonLd from "@/components/seo/JsonLd";
import { createBlogSchema } from "@/utils/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Learning Hub: State Tests and Study Tips | TutorExel",
  description: "Guides and tips for US parents, from state test and MAP Growth preparation to choosing an online tutor and building study habits.",
  path: "/blog",
  region: "us",
});

export default async function UsBlogPage() {
  const posts = await getPostsByRegion("us");
  return (
    <>
      <JsonLd data={createBlogSchema(posts, "us")} />
      <BlogListView posts={posts} region="us" />
    </>
  );
}
