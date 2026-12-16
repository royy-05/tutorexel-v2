import { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { getPostsByRegion } from "@/lib/blog-data";
import BlogListView from "@/components/blog/BlogListView";
import JsonLd from "@/components/seo/JsonLd";
import { createBlogSchema } from "@/utils/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  path: "/blog",
  region: "ca",
});

export default async function CaBlogPage() {
  const posts = await getPostsByRegion("ca");
  return (
    <>
      <JsonLd data={createBlogSchema(posts, "ca")} />
      <BlogListView posts={posts} region="ca" />
    </>
  );
}

