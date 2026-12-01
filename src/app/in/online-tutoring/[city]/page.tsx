import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Pricing from "@/components/home/Pricing";
import CTA from "@/components/home/CTA";
import CityFaq from "@/app/(au)/online-tutoring/[city]/CityFaq";
import JsonLd from "@/components/seo/JsonLd";
import { createBreadcrumbSchema, createFaqSchema } from "@/utils/schema";
import { IN_CITIES } from "@/data/in-cities";
import "@/app/(au)/online-tutoring/[city]/city.css";

export async function generateStaticParams() {
  return IN_CITIES.map((c) => ({
    city: c.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = IN_CITIES.find((c) => c.slug === slug);
  if (!city) {
    return {};
  }
  const { buildMetadata } = await import("@/utils/seo");
  return buildMetadata({
    path: `/online-tutoring/${slug}`,
    region: "in",
  });
}

export default async function InCityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const city = IN_CITIES.find((c) => c.slug === slug);

  if (!city) {
    notFound();
  }

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://www.tutorexel.com/in" },
    { name: "Online Tutoring", url: "https://www.tutorexel.com/in/online-tutoring" },
    { name: city.name, url: `https://www.tutorexel.com/in/online-tutoring/${city.slug}` },
  ]);

  const faqSchema = createFaqSchema(city.faqs);
  const otherCities = IN_CITIES.filter((c) => c.slug !== city.slug);

  const howItWorksSteps = [
    {
      number: 1,
      title: "Book a Free Assessment",
      description: `Start with a diagnostic check or free trial class for your child in ${city.name}.`,
    },
    {
      number: 2,
      title: "Select Board & Format",
      description: "Choose CBSE or ICSE alignment and either Group Classes (4 to 6 students) or One-to-One Classes.",
    },
    {
      number: 3,
      title: "Join Live 60-Min Classes",
      description: "Attend scheduled classes in Indian Standard Time with guided concept practice and live doubt solving.",
    },
    {
      number: 4,
      title: "Track Regular Progress",
      description: "Follow learning milestones with chapter practice, school exam prep and regular parent feedback.",
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      <section className="city-banner">
        <div className="city-banner__decoration city-banner__decoration--left">
          <Image
            src="/images/about/left-line.webp"
            alt=""
            width={200}
            height={200}
            className="city-banner__curve city-banner__curve--1"
          />
        </div>
        <div className="city-banner__decoration city-banner__decoration--right">
          <Image
            src="/images/about/star-design.webp"
            alt=""
            width={200}
            height={200}
            className="city-banner__curve city-banner__curve--4"
          />
          <Image
            src="/images/about/right-line.webp"
            alt=""
            width={200}
            height={200}
            className="city-banner__curve city-banner__curve--3"
          />
        </div>

        <div className="container">
          <div className="city-banner__content">
            <h1 className="city-banner__title">
              Online Tutoring in{" "}
              <br />
              <span className="city-banner__title-highlight">{city.name}</span>{" "}
              <span className="city-banner__title-star">
                <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
              </span>
            </h1>
            <p className="city-banner__subtitle">{city.angleText}</p>
            <div className="city-banner__actions">
              <Link href="/in/free-trial" className="btn btn-primary btn-lg">
                Book Free Trial
              </Link>
              <Link href="/in/free-assessment" className="btn btn-outline btn-lg">
                Free Assessment
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="city-why section">
        <div className="container">
          <div className="city-why__header">
            <p className="city-why__label">
              <Image src="/images/icons/circle_icon.webp" alt="" width={20} height={20} className="city-why__label-icon" />
              Online Tutoring in {city.name}
            </p>
            <h2 className="city-why__title">{city.angleHeading}</h2>
          </div>

          <div className="city-why__content">
            <p className="city-why__description">{city.angleText}</p>
            <p className="city-why__fact">
              <strong>Overview:</strong> {city.localFact}
            </p>
          </div>
        </div>
      </section>

      <section className="city-offer">
        <div className="container">
          <div className="city-offer__header">
            <p className="city-offer__label">
              <Image src="/images/icons/circle_icon.webp" alt="" width={20} height={20} className="city-offer__label-icon" />
              Subject Programmes
            </p>
            <h2 className="city-offer__title">What We Offer {city.name} Students</h2>
            <p className="city-offer__subtitle">
              Structured live online programmes for Classes 2 to 10 aligned with CBSE and ICSE curricula in {city.state}.
            </p>
          </div>

          <div className="city-offer__grid">
            <div className="city-offer__card">
              <div className="city-offer__card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="city-offer__card-title">Maths Tutoring</h3>
              <p className="city-offer__card-description">
                Classes 2 to 10 Maths aligned to CBSE and ICSE. Build clear foundations across number work, arithmetic, algebra, geometry and mensuration.
              </p>
              <Link href="/in/subjects/class-6/maths" className="city-offer__card-btn">
                View Maths Curriculum
              </Link>
            </div>

            <div className="city-offer__card">
              <div className="city-offer__card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M6.5 2H20V22H6.5A2.5 2.5 0 0 1 4 19.5V4.5A2.5 2.5 0 0 1 6.5 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="city-offer__card-title">English Tutoring</h3>
              <p className="city-offer__card-description">
                Classes 2 to 10 English aligned to CBSE and ICSE, covering reading comprehension, grammar, vocabulary and structured writing skills.
              </p>
              <Link href="/in/subjects/class-6/english" className="city-offer__card-btn">
                View English Curriculum
              </Link>
            </div>

            <div className="city-offer__card">
              <div className="city-offer__card-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M9 11L12 14L22 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 12V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H16" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="city-offer__card-title">Science &amp; EVS</h3>
              <p className="city-offer__card-description">
                Science/EVS for Classes 2 to 5 and Science for Classes 6 to 10 aligned to CBSE and ICSE, building understanding across core science topics.
              </p>
              <Link href="/in/subjects/class-6/science" className="city-offer__card-btn">
                View Science Curriculum
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="city-how">
        <div className="container">
          <div className="city-how__header">
            <p className="city-how__label">
              <Image src="/images/icons/circle_icon.webp" alt="" width={20} height={20} className="city-how__label-icon" />
              Getting Started
            </p>
            <h2 className="city-how__title">How It Works</h2>
            <p className="city-how__subtitle">
              A clear 4-step process for {city.name} students across Classes 2 to 10.
            </p>
          </div>

          <div className="city-how__grid">
            {howItWorksSteps.map((step) => (
              <div className="city-how__card" key={step.number}>
                <div className="city-how__card-number">{step.number}</div>
                <h3 className="city-how__card-title">{step.title}</h3>
                <p className="city-how__card-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pricing region="in" />

      <section className="city-faq section">
        <div className="container">
          <div className="city-faq__header">
            <p className="city-faq__label">
              <Image src="/images/icons/circle_icon.webp" alt="" width={20} height={20} className="city-faq__label-icon" />
              Common Questions
            </p>
            <h2 className="city-faq__title">Online Tutoring in {city.name}: FAQs</h2>
            <p className="city-faq__subtitle">
              Answers to common parent questions about live online classes in {city.name}.
            </p>
          </div>

          <CityFaq faqData={city.faqs} />
        </div>
      </section>

      <section className="city-links">
        <div className="container">
          <div className="city-links__content">
            <h2 className="city-links__title">Explore More</h2>
            <div className="city-links__grid">
              <Link href="/in/subjects" className="city-links__link">All Subjects</Link>
              <Link href="/in/pricing" className="city-links__link">Pricing</Link>
              <Link href="/in/free-assessment" className="city-links__link">Free Assessment</Link>
              <Link href="/in/exam-prep" className="city-links__link">Exam Preparation</Link>
              <Link href="/in/online-tutoring" className="city-links__link">All Cities</Link>
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/in/online-tutoring/${c.slug}`}
                  className="city-links__link"
                >
                  Online Tutoring {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA region="in" />
    </>
  );
}
