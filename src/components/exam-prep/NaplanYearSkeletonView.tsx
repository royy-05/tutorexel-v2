import Link from "next/link";
import ExamPrepInteractions from "@/components/exam-prep/ExamPrepInteractions";
import TemplateTrustBlocks from "@/components/shared/TemplateTrustBlocks";
import type { NaplanYearPageData } from "@/data/naplan-year-pages";
import "@/app/(au)/exam-prep/naplan/naplan.css";

export default function NaplanYearSkeletonView({
  data,
}: {
  data: NaplanYearPageData;
}) {
  const baseUrl = "https://www.tutorexel.com";
  const pageUrl = `${baseUrl}${data.path}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Exam Prep", item: `${baseUrl}/exam-prep` },
        { "@type": "ListItem", position: 3, name: "NAPLAN", item: `${baseUrl}/exam-prep/naplan` },
        { "@type": "ListItem", position: 4, name: `Year ${data.year}`, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Course",
      name: `Year ${data.year} NAPLAN Preparation`,
      description: data.hero.subtitle,
      provider: {
        "@type": "Organization",
        name: "TutorExel",
        url: baseUrl,
      },
      url: pageUrl,
    },
    ...(data.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: data.faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="xp xp-naplan">
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <section className="xd-hero">
        <div className="wrap xd-grid">
          <div>
            <nav aria-label="Breadcrumb" className="crumbs">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/exam-prep">Exam Prep</Link>
              <span aria-hidden="true">/</span>
              <Link href="/exam-prep/naplan">NAPLAN</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Year {data.year}</span>
            </nav>
            <span className="eyebrow">{data.hero.eyebrow}</span>
            <h1 className="hub-title">{data.hero.h1}</h1>
            <p className="hub-sub">{data.hero.subtitle}</p>
            <div className="xd-cta">
              <Link className="btn btn-hi" href="/free-assessment">
                Book a Free Assessment
              </Link>
              <Link className="btn btn-ghost" href="/free-trial">
                Book a Free Trial
              </Link>
            </div>
          </div>
          {data.glance.length > 0 && (
            <aside aria-label={`Year ${data.year} NAPLAN at a Glance`} className="glance">
              <p className="glance-t">Year {data.year} NAPLAN at a Glance</p>
              <ul className="xfacts">
                {data.glance.map((item) => (
                  <li key={item.label}>
                    <span>
                      <b>{item.label}</b> {item.value}
                    </span>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </section>

      {data.domains.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <div className="doms">
              {data.domains.map((domain) => (
                <article key={domain.title} className="dom">
                  <h3>{domain.title}</h3>
                  <p>{domain.summary}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {data.faqs.length > 0 && (
        <section className="sec sec-alt">
          <div className="wrap faq-grid">
            <div className="faqs">
              {data.faqs.map((faq) => (
                <details key={faq.question} className="faq">
                  <summary>
                    {faq.question}
                    <span aria-hidden="true" className="faq-ic" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <TemplateTrustBlocks region="au" includeTestimonials />

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <div className="final-txt">
              <h2>Ready to See Your Child Excel?</h2>
              <div className="final-actions">
                <Link className="btn btn-hi" href="/enroll">
                  Book Online Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExamPrepInteractions />
    </div>
  );
}
