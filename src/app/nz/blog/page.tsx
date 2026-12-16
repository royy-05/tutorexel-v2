import { Metadata } from "next";
import { buildMetadata } from "@/utils/seo";
import { getPostsByRegion } from "@/lib/blog-data";
import BlogListView from "@/components/blog/BlogListView";
import JsonLd from "@/components/seo/JsonLd";
import { createBlogSchema } from "@/utils/schema";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  path: "/blog",
  region: "nz",
});

export default async function NzBlogPage() {
  const posts = await getPostsByRegion("nz");
  return (
    <>
      <JsonLd data={createBlogSchema(posts, "nz")} />
      <BlogListView posts={posts} region="nz" />
    </>
  );
}

