import { REGIONS_CONFIG, COMPANY_POSTAL_ADDRESS, ORGANIZATION_IMAGE, type RegionCode } from "@/data/regions";
import { REGION_LOCALE_MAP, type Region as SeoRegion } from "@/utils/seo";
import { organizationJsonLd, orgRef, type Region } from "@/lib/seo/entity";
import { decodeBlogText } from "@/lib/text-utils";
import { rewriteStagingOriginUrl } from "@/lib/blog-links";

export function getOrganizationSchema(region: RegionCode = "au"): Record<string, unknown> {
  return organizationJsonLd(region as Region) as unknown as Record<string, unknown>;
}

export const organizationSchema: Record<string, unknown> = getOrganizationSchema("au");

export const websiteSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "TutorExel",
  url: "https://www.tutorexel.com",
  publisher: orgRef,
};

export function createCourseSchema(
  yearLevel: string,
  subject: string,
  description: string,
  region: RegionCode = "au",
  price?: number | string
): Record<string, unknown> {
  const config = REGIONS_CONFIG[region] || REGIONS_CONFIG.au;
  const hasPrice = price !== undefined && price !== null && price !== "";
  const includeOffers = region === "in" ? hasPrice : region !== "us";

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${yearLevel} ${subject} Tutoring`,
    description,
    provider: orgRef,
    educationalLevel: yearLevel,
    inLanguage: config.locale,
    courseMode: "online",
    ...(includeOffers && {
      offers: {
        "@type": "Offer",
        category: "Online Tutoring",
        priceCurrency: config.currency,
        ...(hasPrice && { price: String(price) }),
        eligibleRegion: {
          "@type": "Country",
          name: config.countryName,
        },
      },
    }),
  };
}

export function createFaqSchema(
  faqs: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * A named writer is marked up as a Person working for TutorExel, which is a
 * stronger authorship signal than the organisation alone. Brand bylines such
 * as "TutorExel Team" stay as the Organization.
 */
function blogAuthorSchema(author?: string): Record<string, unknown> {
  const name = (author || "").trim();
  if (!name || /tutorexel/i.test(name)) {
    return { "@type": "Organization", name: name || "TutorExel", url: "https://www.tutorexel.com" };
  }
  return { "@type": "Person", name, worksFor: orgRef };
}

export function createBlogPostingSchema(post: {
  title: string;
  excerpt?: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  slug: string;
  region?: RegionCode;
  author?: string;
}): Record<string, unknown> {
  const region = post.region || "au";
  const prefix = region === "au" ? "" : `/${region}`;
  const canonicalUrl = rewriteStagingOriginUrl(`https://www.tutorexel.com${prefix}/blog/${post.slug}`);
  const inLanguage = REGION_LOCALE_MAP[region as SeoRegion] || "en-AU";

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: decodeBlogText(post.title),
    description: decodeBlogText(post.excerpt || ""),
    image: post.image.startsWith("http") ? post.image : `https://www.tutorexel.com${post.image}`,
    datePublished: post.datePublished,
    dateModified: post.dateModified || post.datePublished,
    inLanguage,
    author: blogAuthorSchema(post.author),
    publisher: orgRef,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };
}


export function createServiceSchema(
  services: Array<{
    name: string;
    description: string;
    price: string;
    priceSuffix: string;
  }>,
  region: RegionCode = "au"
): Record<string, unknown>[] {
  const config = REGIONS_CONFIG[region] || REGIONS_CONFIG.au;

  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: orgRef,
    areaServed: {
      "@type": "Country",
      name: config.countryName,
    },
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: config.currency,
      description: service.priceSuffix,
      eligibleRegion: {
        "@type": "Country",
        name: config.countryName,
      },
    },
  }));
}

export function createBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function createContactPageSchema(
  regionOrUrl: RegionCode | string = "https://www.tutorexel.com/contact",
  description?: string
): Record<string, unknown> {
  const isRegionCode = regionOrUrl === "au" || regionOrUrl === "us" || regionOrUrl === "ca" || regionOrUrl === "nz";
  const region: RegionCode = isRegionCode ? (regionOrUrl as RegionCode) : regionOrUrl.includes("/us") ? "us" : regionOrUrl.includes("/ca") ? "ca" : regionOrUrl.includes("/nz") ? "nz" : "au";
  const url = isRegionCode
    ? `https://www.tutorexel.com${REGIONS_CONFIG[region]?.basePath || ""}/contact`
    : regionOrUrl;

  if (region === "ca") {
    const config = REGIONS_CONFIG.ca;
    return {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: `Contact TutorExel ${config.countryName}`,
      url: `https://www.tutorexel.com${config.basePath}/contact`,
      description: description || "Questions about online tutoring? Contact TutorExel by form, email or WhatsApp.",
      publisher: {
        "@type": "EducationalOrganization",
        name: "TutorExel",
        url: "https://www.tutorexel.com",
      },
    };
  }

  const isUs = region === "us";
  const isNz = region === "nz";
  const defaultDesc = isUs
    ? "Questions about online tutoring for your child in Grades 2 to 10? Contact TutorExel by form, email or WhatsApp and book a free trial class."
    : isNz
    ? "Questions about online tutoring for your child in Years 2 to 10? Contact TutorExel by form, email or WhatsApp and book a free trial class. We reply within 24 hours."
    : undefined;

  const resolvedDesc = description || defaultDesc;

  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact TutorExel",
    url,
    ...(resolvedDesc && { description: resolvedDesc }),
  };
}

export function createAboutPageSchema(
  regionOrUrl: RegionCode | string = "https://www.tutorexel.com/about",
  description?: string
): Record<string, unknown> {
  const isRegionCode = regionOrUrl === "au" || regionOrUrl === "us" || regionOrUrl === "ca" || regionOrUrl === "nz";
  const region: RegionCode = isRegionCode ? (regionOrUrl as RegionCode) : regionOrUrl.includes("/us") ? "us" : regionOrUrl.includes("/ca") ? "ca" : regionOrUrl.includes("/nz") ? "nz" : "au";
  const url = isRegionCode
    ? `https://www.tutorexel.com${REGIONS_CONFIG[region]?.basePath || ""}/about`
    : regionOrUrl;

  if (region === "ca") {
    const config = REGIONS_CONFIG.ca;
    return {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: `About TutorExel ${config.countryName}`,
      url: `https://www.tutorexel.com${config.basePath}/about`,
      description: description || "Built by educators and trusted by families. Structured, curriculum-aligned online tutoring.",
      publisher: {
        "@type": "EducationalOrganization",
        name: "TutorExel",
        url: "https://www.tutorexel.com",
      },
    };
  }

  const isUs = region === "us";
  const isNz = region === "nz";
  const defaultDesc = isUs
    ? "Meet TutorExel, online tutoring for U.S. students in Grades 2 to 10. Structured, standards-aligned lessons with progress reports."
    : isNz
    ? "Meet TutorExel, online tutoring for Kiwi students in Years 2 to 10. Structured, curriculum-aligned lessons with progress reports. Book a free trial today."
    : undefined;

  const resolvedDesc = description || defaultDesc;

  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About TutorExel",
    url,
    ...(resolvedDesc && { description: resolvedDesc }),
  };
}

export function createWebPageSchema(
  name: string,
  description: string,
  url: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
  };
}

/**
 * Blog schema for a regional Learning Hub listing page, with the most recent
 * posts as BlogPosting stubs so crawlers and AI assistants can see what the
 * hub covers without rendering the client list.
 */
export function createBlogSchema(
  posts: Array<{ title?: string; slug?: string; publishedAt?: string; excerpt?: string }>,
  region: RegionCode = "au"
): Record<string, unknown> {
  const prefix = region === "au" ? "" : `/${region}`;
  const hubUrl = `https://www.tutorexel.com${prefix}/blog`;
  const inLanguage = REGION_LOCALE_MAP[region as SeoRegion] || "en-AU";

  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${hubUrl}#blog`,
    name: "TutorExel Learning Hub",
    url: hubUrl,
    inLanguage,
    publisher: orgRef,
    blogPost: posts
      .filter((p) => p.title && p.slug)
      .slice(0, 20)
      .map((p) => ({
        "@type": "BlogPosting",
        headline: decodeBlogText(p.title),
        url: rewriteStagingOriginUrl(`${hubUrl}/${p.slug}`),
        ...(p.publishedAt ? { datePublished: new Date(p.publishedAt).toISOString().split("T")[0] } : {}),
      })),
  };
}
