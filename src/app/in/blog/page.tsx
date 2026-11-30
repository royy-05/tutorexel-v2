import { buildMetadata } from "@/utils/seo";
import { getPostsByRegion } from "@/lib/blog-data";
import BlogListView from "@/components/blog/BlogListView";

export const revalidate = 60;

export const metadata = buildMetadata({
  path: "/blog",
  region: "in",
});

export default async function InBlogPage() {
  const posts = await getPostsByRegion("in");
  return <BlogListView posts={posts} region="in" />;
}
