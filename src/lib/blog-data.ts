import { SanityPost } from '@/sanity/types';
import * as sanity from '@/sanity/client';
import * as wp from '@/lib/wordpress/client';
import { decodeBlogText, decodeHtmlEntities } from '@/lib/text-utils';
import { rewriteBlogContentLinks } from '@/lib/blog-links';
import { isRegionPublic } from '@/data/regions';
import { resolveSeoRedirect } from '@/data/redirects-seo';
import { resolveBlogLinkRedirect } from '@/data/redirects-blog-links';

export function isWordPressSource(): boolean {
  return (process.env.BLOG_SOURCE || '').toLowerCase().trim() === 'wordpress';
}

export function formatPostDate(dateString: string | undefined): string {
  return sanity.formatPostDate(dateString);
}

function normalizePostForRender(post: SanityPost, region: string): SanityPost {
  const effectiveRegion = (region || post.region || 'au').toLowerCase().trim();
  const slug = post.slug;
  return {
    ...post,
    title: decodeHtmlEntities(post.title),
    excerpt: post.excerpt ? decodeBlogText(post.excerpt) : post.excerpt,
    dek: post.dek ? decodeBlogText(post.dek) : post.dek,
    metaTitle: post.metaTitle ? decodeHtmlEntities(post.metaTitle) : post.metaTitle,
    metaDescription: post.metaDescription
      ? decodeBlogText(post.metaDescription)
      : post.metaDescription,
    bodyHtml: post.bodyHtml
      ? rewriteBlogContentLinks(post.bodyHtml, { region: effectiveRegion, slug })
      : post.bodyHtml,
  };
}

export async function getPostsByRegion(region: string): Promise<SanityPost[]> {
  const cleanRegion = (region || 'au').toLowerCase().trim();
  if (cleanRegion === 'in') {
    if (!process.env.WP_REGION_ID_IN || !isWordPressSource()) {
      return [];
    }
    const posts = await wp.getWpPostsByRegion('in');
    return (posts || []).map((p) => normalizePostForRender(p, 'in'));
  }

  if (isWordPressSource()) {
    // Let WP errors throw so Next.js keeps cached ISR list instead of caching empty/Sanity fallback.
    const posts = await wp.getWpPostsByRegion(cleanRegion);
    if (posts && posts.length > 0) {
      return posts.map((p) => normalizePostForRender(p, cleanRegion));
    }
  }

  const sanityPosts = await sanity.getPostsByRegion(cleanRegion);
  return sanityPosts.map((p) => normalizePostForRender(p, cleanRegion));
}

export async function getPostBySlugAndRegion(
  slug: string,
  region: string
): Promise<SanityPost | null> {
  const cleanRegion = (region || 'au').toLowerCase().trim();
  if (cleanRegion === 'in') {
    if (!process.env.WP_REGION_ID_IN || !isWordPressSource()) {
      return null;
    }
    const post = await wp.getWpPostBySlugAndRegion(slug, 'in');
    return post ? normalizePostForRender(post, 'in') : null;
  }

  if (isWordPressSource()) {
    // Do NOT catch WP timeouts/5xx/429; only fall through if WP answered cleanly that slug does not exist.
    const post = await wp.getWpPostBySlugAndRegion(slug, cleanRegion);
    if (post) {
      return normalizePostForRender(post, cleanRegion);
    }
  }

  const sanityPost = await sanity.getPostBySlugAndRegion(slug, cleanRegion);
  return sanityPost ? normalizePostForRender(sanityPost, cleanRegion) : null;
}

/**
 * When a post exists in WordPress under a different public region, returns that
 * region and its canonical destination path so callers can redirect without a
 * wrong-region self-canonical.
 */
export async function resolveCrossRegionBlogRedirect(
  slug: string,
  requestedRegion: string
): Promise<{ region: string; path: string } | null> {
  if (!isWordPressSource()) {
    return null;
  }
  const cleanRequested = (requestedRegion || 'au').toLowerCase().trim();
  const ownerRegion = await wp.getWpPostOwnerRegion(slug);
  if (!ownerRegion || ownerRegion === cleanRequested || !isRegionPublic(ownerRegion as 'au' | 'us' | 'ca' | 'nz' | 'in')) {
    return null;
  }

  const basePath = ownerRegion === 'au' ? `/blog/${slug}` : `/${ownerRegion}/blog/${slug}`;
  const seoRedirect = resolveSeoRedirect(basePath);
  const linkRedirect = resolveBlogLinkRedirect(seoRedirect?.to || basePath);
  const finalPath = linkRedirect || seoRedirect?.to || basePath;
  return { region: ownerRegion, path: finalPath };
}

export async function getRelatedPosts(
  slug: string,
  region: string
): Promise<SanityPost[]> {
  const cleanRegion = (region || 'au').toLowerCase().trim();
  if (cleanRegion === 'in') {
    if (!process.env.WP_REGION_ID_IN || !isWordPressSource()) {
      return [];
    }
    const related = await wp.getWpRelatedPosts(slug, 'in');
    return (related || []).map((p) => normalizePostForRender(p, 'in'));
  }

  if (isWordPressSource()) {
    const related = await wp.getWpRelatedPosts(slug, cleanRegion);
    if (related && related.length > 0) {
      return related.map((p) => normalizePostForRender(p, cleanRegion));
    }
  }

  const sanityRelated = await sanity.getRelatedPosts(slug, cleanRegion);
  return sanityRelated.map((p) => normalizePostForRender(p, cleanRegion));
}

export async function getAllSlugsByRegion(region: string): Promise<string[]> {
  const cleanRegion = (region || 'au').toLowerCase().trim();
  if (cleanRegion === 'in') {
    if (!process.env.WP_REGION_ID_IN || !isWordPressSource()) {
      return [];
    }
    return (await wp.getWpAllSlugsByRegion('in')) || [];
  }

  if (isWordPressSource()) {
    const slugs = await wp.getWpAllSlugsByRegion(cleanRegion);
    if (slugs && slugs.length > 0) {
      return slugs;
    }
  }
  return sanity.getAllSlugsByRegion(cleanRegion);
}

export async function getAllSlugsForSitemap(): Promise<
  Array<{
    slug: string;
    region: string;
    publishedAt?: string;
    _updatedAt?: string;
    noindex?: boolean;
    imageUrl?: string;
  }>
> {
  if (isWordPressSource()) {
    // Let WP errors propagate so sitemap revalidation fails safely rather than caching empty blog URLs.
    return await wp.getWpAllSlugsForSitemap();
  }
  return sanity.getAllSlugsForSitemap();
}
