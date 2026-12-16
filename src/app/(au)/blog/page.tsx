import { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { getPostsByRegion } from "@/lib/blog-data";
import BlogListView from "@/components/blog/BlogListView";
import JsonLd from "@/components/seo/JsonLd";
import { createBlogSchema } from "@/utils/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  path: "/blog",
  region: "au",
});

export default async function BlogPage() {
  const posts = await getPostsByRegion("au");
  return (
    <>
      <JsonLd data={createBlogSchema(posts, "au")} />
      <BlogListView posts={posts} region="au" />
    </>
  );
}

