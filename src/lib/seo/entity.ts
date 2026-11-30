// One Organization entity, referenced everywhere by @id.
// Use organizationJsonLd(region) in the root layout (replaces the current EducationalOrganization block),
// and orgRef in WebSite.publisher, BlogPosting.publisher, Course.provider and Service.provider.
// Items marked CONFIRM need the client's sign-off before going live.

export const SITE = "https://www.tutorexel.com";
export const ORG_ID = `${SITE}/#organization`;

export type Region = "au" | "us" | "ca" | "nz" | "in";

// Verified live 24 Oct 2026. The current sameAs (instagram.com/tutorexel, facebook.com/tutorexel,
// linkedin.com/company/tutorexel) point to an unrelated account, a personal profile and a dead page.
const SAME_AS = [
  "https://www.linkedin.com/company/tutor-exel",
  "https://www.instagram.com/tutorexellearning/",
  "https://www.facebook.com/profile.php?id=61579444003084",
  "https://www.localsearch.com.au/profile/tutorexel/cmob4ebes002e02l18304hamn",
  // Add when live: Trustpilot / ProductReview.com.au / YouTube channel / Google Business Profile
];

const PHONES: Partial<Record<Region, string>> = {
  au: "+61-469-833-028",
  nz: "+61-469-833-028",
  us: "+1-206-797-7387",
  ca: "+1-206-797-7387",
};

const COUNTRY: Record<Region, string> = {
  au: "Australia",
  us: "United States",
  ca: "Canada",
  nz: "New Zealand",
  in: "India",
};

export const orgRef = { "@id": ORG_ID };

export function organizationJsonLd(region: Region = "au") {
  const isIn = region === "in";
  const inPhone = process.env.NEXT_PUBLIC_IN_PHONE;

  const telephone = isIn ? inPhone : (PHONES[region] ?? PHONES.au);

  const contactPoints = isIn
    ? (inPhone
        ? [
            {
              "@type": "ContactPoint",
              telephone: inPhone,
              contactType: "customer service",
              areaServed: "IN",
              availableLanguage: "English",
            },
          ]
        : [])
    : (Object.entries(PHONES) as [Region, string][]).map(([r, tel]) => ({
        "@type": "ContactPoint",
        telephone: tel,
        contactType: "customer service",
        areaServed: r.toUpperCase(),
        availableLanguage: "English",
      }));

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": ORG_ID,
    name: "TutorExel",
    url: isIn ? `${SITE}/in` : SITE,
    logo: `${SITE}/images/logo.svg`,
    image: `${SITE}/images/og-hero.jpg`,
    description: isIn
      ? "Live online tutoring in Maths, English and Science for school students in India, delivered 1-on-1 or in small groups and aligned to CBSE and ICSE curriculum."
      : "Live online tutoring in Maths, English and Science for school students in Australia, the United States, Canada and New Zealand, delivered 1-on-1 or in small groups and aligned to each country's curriculum.",
    ...(!isIn && {
      address: {
        "@type": "PostalAddress",
        streetAddress: "17 Statham View",
        addressLocality: "Cranbourne West",
        addressRegion: "VIC",
        postalCode: "3977",
        addressCountry: "AU",
      },
    }),
    areaServed: isIn
      ? { "@type": "Country", "name": "India" }
      : Object.entries(COUNTRY)
          .filter(([k]) => k !== "in")
          .map(([, name]) => ({ "@type": "Country", name })),
    ...(contactPoints.length > 0 && { contactPoint: contactPoints }),
    ...(telephone && { telephone }),
    knowsAbout: isIn
      ? [
          "Mathematics tutoring",
          "English tutoring",
          "Science tutoring",
          "CBSE school exam preparation",
          "ICSE school exam preparation",
          "Olympiad preparation",
          "Competitive foundation",
          "Scholarship test preparation",
        ]
      : [
          "Mathematics tutoring",
          "English tutoring",
          "Science tutoring",
          "NAPLAN preparation",
          "ICAS preparation",
          "Selective school test preparation",
          "EQAO preparation",
          "OSSLT preparation",
          "STAAR preparation",
          "MAP Growth preparation",
          "NCEA support",
          "e-asTTle preparation",
        ],
    sameAs: SAME_AS,
  };
}

// Real people as authors. Create /about/team/<slug> pages with photo, qualifications and LinkedIn.
export interface Author {
  name: string;
  slug: string;
  jobTitle: string; // e.g. "Head of Mathematics, B.Ed (Secondary Maths)"
  linkedin?: string;
}

export function authorJsonLd(a: Author) {
  return {
    "@type": "Person",
    "@id": `${SITE}/about/team/${a.slug}#person`,
    name: a.name,
    jobTitle: a.jobTitle,
    url: `${SITE}/about/team/${a.slug}`,
    worksFor: orgRef,
    ...(a.linkedin ? { sameAs: [a.linkedin] } : {}),
  };
}
