import { createImageUrlBuilder } from '@sanity/image-url';
import { client } from './client';
import { proxyWpImageUrl } from '@/lib/blog-links';

const builder = createImageUrlBuilder(client);

export function urlForImage(source: any) {
  if (!source) return null;
  if (typeof source === 'string') {
    return {
      auto: () => ({ fit: () => ({ url: () => source }), url: () => source }),
      fit: () => ({ url: () => source }),
      url: () => source,
    };
  }
  if (typeof source.url === 'string') {
    return {
      auto: () => ({ fit: () => ({ url: () => source.url }), url: () => source.url }),
      fit: () => ({ url: () => source.url }),
      url: () => source.url,
    };
  }
  if (typeof source.source_url === 'string') {
    return {
      auto: () => ({ fit: () => ({ url: () => source.source_url }), url: () => source.source_url }),
      fit: () => ({ url: () => source.source_url }),
      url: () => source.source_url,
    };
  }
  try {
    return builder.image(source);
  } catch {
    return null;
  }
}

export function getPostImageUrl(
  mainImage: any,
  imageUrl?: string,
  fallback: string = '/images/blog/blog1.webp'
): string {
  if (typeof mainImage === 'string' && mainImage.length > 0) {
    return proxyWpImageUrl(mainImage, true);
  }
  if (mainImage && typeof mainImage.url === 'string' && mainImage.url.length > 0) {
    return proxyWpImageUrl(mainImage.url, true);
  }
  if (mainImage && typeof mainImage.source_url === 'string' && mainImage.source_url.length > 0) {
    return proxyWpImageUrl(mainImage.source_url, true);
  }
  if (mainImage && mainImage.asset && mainImage.asset._ref) {
    try {
      return proxyWpImageUrl(builder.image(mainImage).auto('format').fit('max').url(), true);
    } catch {
      // fallback if builder fails
    }
  }
  if (imageUrl && imageUrl.length > 0) {
    return proxyWpImageUrl(imageUrl, true);
  }
  return fallback;
}
