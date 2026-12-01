import { Metadata } from "next";
import { buildMetadata, getRegionalAlternates, REGION_OG_LOCALE_MAP, INDEXABLE_ROBOTS, NOINDEX_ROBOTS, NOINDEX_NOFOLLOW_ROBOTS } from "@/utils/seo";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { createBlogPostingSchema, createBreadcrumbSchema } from "@/utils/schema";
import {
  getPostBySlugAndRegion,
  getAllSlugsByRegion,
  getRelatedPosts,
} from "@/lib/blog-data";
import { getPostImageUrl } from "@/sanity/image";
import BlogArticleView from "@/components/blog/BlogArticleView";

export const revalidate = 60;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugsByRegion("in");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlugAndRegion(slug, "in");
  if (!post) {
    return { title: "Post Not Found | TutorExel" };
  }

  const isSample = slug === "sample-article-in" || slug.startsWith("sample-article");
  if (isSample || post.noindex) {
    return buildMetadata({
      title: post.metaTitle?.trim() || `${post.title} | TutorExel`,
      description: post.metaDescription?.trim() || post.dek?.trim() || post.excerpt || "",
      path: `/blog/${post.slug}`,
      region: "in",
      noindex: true,
    });
  }

  const imgSrc = getPostImageUrl(post.mainImage, post.imageUrl);
  const metaTitle = post.metaTitle?.trim() || `${post.title} | TutorExel`;
  const metaDescription = post.metaDescription?.trim() || post.dek?.trim() || post.excerpt || "";
  const alternates = getRegionalAlternates('/blog/' + post.slug, 'in');
  const canonicalUrl = alternates.canonical;

  const isIndiaLive = process.env.NEXT_PUBLIC_IN_LIVE === "true";

  return {
    title: metaTitle,
    description: metaDescription,
    robots: !isIndiaLive
      ? NOINDEX_NOFOLLOW_ROBOTS
      : post.noindex
      ? NOINDEX_ROBOTS
      : INDEXABLE_ROBOTS,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "TutorExel",
      locale: REGION_OG_LOCALE_MAP.in,
      type: "article",
      images: [{ url: imgSrc, width: 1200, height: 630, alt: post.mainImage?.alt || `TutorExel India article cover: ${post.title}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [imgSrc],
    },
    alternates,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlugAndRegion(slug, "in");

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(slug, "in");
  const featuredImgSrc = getPostImageUrl(post.mainImage, post.imageUrl);

  const datePublished = post.publishedAt
    ? new Date(post.publishedAt).toISOString().split('T')[0]
    : new Date().toISOString().split('T')[0];

  const dateModified = post._updatedAt
    ? new Date(post._updatedAt).toISOString().split('T')[0]
    : datePublished;

  const blogPostSchema = createBlogPostingSchema({
    title: post.title,
    excerpt: post.excerpt || post.dek || "",
    image: featuredImgSrc,
    datePublished,
    dateModified,
    slug: post.slug,
    region: "in",
    author: post.author || "TutorExel",
  });

  const blogBreadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/in" },
    { name: "Learning Hub", url: "https://www.tutorexel.com/in/blog" },
    { name: post.title, url: `https://www.tutorexel.com/in/blog/${post.slug}` },
  ]);

  return (
    <>
      <JsonLd data={blogPostSchema} />
      <JsonLd data={blogBreadcrumbSchema} />
      <BlogArticleView
        post={post}
        relatedPosts={relatedPosts}
        region="in"
      />
    </>
  );
}
