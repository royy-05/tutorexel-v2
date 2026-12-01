/* eslint-disable @next/next/no-img-element */
import { buildMetadata } from "@/utils/seo";
import Link from "next/link";
import ExamPrepInteractions from "@/components/exam-prep/ExamPrepInteractions";
import { IN_CITIES } from "@/data/in-cities";
import "@/app/(au)/online-tutoring/online-tutoring.css";

export const metadata = buildMetadata({
  path: "/online-tutoring",
  region: "in",
});

export default function InOnlineTutoringHubPage() {
  return (
    <div className="xp xp-cities">
      <section className="hub-hero">
        <svg
          aria-hidden="true"
          className="bb-line bb-line--left"
          fill="none"
          viewBox="0 0 200 300"
        >
          <path
            d="M-20 60c40-30 70 10 60 60s-40 90 10 110 60-60 80-120 50-40 70-10"
            stroke="#FFD9B8"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
        <svg
          aria-hidden="true"
          className="bb-line bb-line--right"
          fill="none"
          viewBox="0 0 200 300"
        >
          <path
            d="M10 120c40-40 120-90 150-60s-40 80-30 130 60 60 70 110"
            stroke="#FFD9B8"
            strokeLinecap="round"
            strokeWidth="3"
          />
        </svg>
        <div className="wrap hub-hero-in">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/in">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Online Tutoring</span>
          </nav>
          <span className="eyebrow">
            <svg
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
            </svg>{" "}
            Live online classes across India
          </span>
          <h1 className="hub-title">
            Online Tutoring for Families <span className="grad">Across India</span>
          </h1>
          <p className="hub-sub">
            Live Maths, English and Science classes for Classes 2 to 10, aligned with CBSE and ICSE
            curricula. Pick your city to see how live online sessions fit your school week.
          </p>
          <label className="search hub-search" htmlFor="cq">
            <svg
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <span className="sr">Search for your city</span>
            <input autoComplete="off" id="cq" placeholder="Search for your city" type="search" />
          </label>
          <ul className="hero-stats">
            <li>
              <span className="hs-ic">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
              </span>
              <span>
                <b>{IN_CITIES.length}</b> city guides
              </span>
            </li>
            <li>
              <span className="hs-ic">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 3 2 8l10 5 10-5-10-5ZM6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5" />
                </svg>
              </span>
              <span>
                Classes <b>2 to 10</b>
              </span>
            </li>
            <li>
              <span className="hs-ic">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <span>
                Scheduled in <b>IST</b>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="cH" className="sec">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 id="cH">Pick Your City</h2>
              <p className="muted" id="cStatus">
                {IN_CITIES.length} cities
              </p>
            </div>
          </div>

          <div className="cities" id="cities">
            {IN_CITIES.map((city) => (
              <Link
                key={city.slug}
                className="city"
                data-area="all"
                data-name={`${city.name.toLowerCase()} ${city.state.toLowerCase()}`}
                href={`/in/online-tutoring/${city.slug}`}
              >
                <span className="city-top">
                  <span className="city-pin">
                    <svg
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                      <circle cx="12" cy="9.5" r="2.5" />
                    </svg>
                  </span>
                  <span className="city-area">{city.state}</span>
                </span>
                <b className="city-name">{city.name}</b>
                <span className="city-desc">{city.shortDesc}</span>
                <span className="city-foot">
                  <span className="city-time">
                    <svg
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                    <span data-tz="Asia/Kolkata">--:--</span> IST
                  </span>
                  <span className="city-go">
                    <svg
                      aria-hidden="true"
                      fill="none"
                      height="16"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth="2.2"
                      viewBox="0 0 24 24"
                      width="16"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              </Link>
            ))}

            <div className="city city--any">
              <span className="city-top">
                <span className="city-pin city-pin--solid">
                  <svg
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
                  </svg>
                </span>
                <span className="city-area">Pan-India</span>
              </span>
              <b className="city-name">Another City in India</b>
              <span className="city-desc">
                Students from any city or town in India can join our live online CBSE and ICSE
                classes in Indian Standard Time.
              </span>
              <Link className="btn btn-hi" href="/in/free-trial">
                Book Free Trial
              </Link>
            </div>
          </div>

          <p className="empty-msg" hidden id="cEmpty">
            No matching city guide found. All live classes are accessible anywhere in India:{" "}
            <Link href="/in/free-trial">Book a free trial</Link>.
          </p>
        </div>
      </section>

      <section className="sec sec--tint">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>How Online Classes Work Across India</h2>
              <p className="muted">Live 60-minute sessions structured around your board and class.</p>
            </div>
          </div>
          <div className="tiles4">
            <div className="tile4">
              <span className="tile-ic">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20V22H6.5A2.5 2.5 0 0 1 4 19.5V4.5A2.5 2.5 0 0 1 6.5 2Z" />
                </svg>
              </span>
              <b>CBSE &amp; ICSE Aligned</b>
              <p>
                Separate pathways cover Maths, English and Science for Classes 2 to 10 (with
                Science/EVS for Classes 2 to 5).
              </p>
            </div>
            <div className="tile4">
              <span className="tile-ic">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="9" cy="7" r="4" />
                  <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2" />
                  <circle cx="19" cy="7" r="2.5" />
                  <path d="M22 21v-1.5a3 3 0 0 0-3-3" />
                </svg>
              </span>
              <b>Small Groups or 1-on-1</b>
              <p>
                Choose Group Classes of 4 to 6 students or One-to-One Classes tailored to your
                child&apos;s pace.
              </p>
            </div>
            <div className="tile4">
              <span className="tile-ic">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <b>IST Evening &amp; Weekend Batches</b>
              <p>
                60-minute live classes run in Indian Standard Time around school hours across the
                week.
              </p>
            </div>
            <div className="tile4">
              <span className="tile-ic">
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 2h9l5 5v15H6z" />
                  <path d="M14 2v6h6M9 13h8M9 17h6" />
                </svg>
              </span>
              <b>Diagnostics &amp; Progress Reports</b>
              <p>
                Start with a free diagnostic assessment and receive regular progress updates and live
                doubt solving.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="fH" className="sec">
        <div className="wrap faq-wrap">
          <div>
            <h2 id="fH">Parent Questions, Answered</h2>
            <p className="muted">
              Have a question about boards, class timings or batch options? Explore our guide or book
              a free trial.
            </p>
            <Link className="btn btn-hi" href="/in/contact">
              Contact Our Team
            </Link>
          </div>
          <div className="faqs">
            <details className="faq" open>
              <summary>
                Does TutorExel teach in my city in India?
                <span aria-hidden="true" className="faq-ic" />
              </summary>
              <p>
                Yes. All sessions are conducted live online, so families across all Indian cities and
                towns can join from home in Indian Standard Time.
              </p>
            </details>
            <details className="faq">
              <summary>
                Which boards and classes are covered?
                <span aria-hidden="true" className="faq-ic" />
              </summary>
              <p>
                We cover CBSE and ICSE curricula for Classes 2 to 10 in Maths, English and Science
                (including Science/EVS in Classes 2 to 5).
              </p>
            </details>
            <details className="faq">
              <summary>
                What is the batch size for online classes?
                <span aria-hidden="true" className="faq-ic" />
              </summary>
              <p>
                Group Classes have 4 to 6 students per batch. We also offer One-to-One Classes for
                students who want individual sessions.
              </p>
            </details>
            <details className="faq">
              <summary>
                How do we get started?
                <span aria-hidden="true" className="faq-ic" />
              </summary>
              <p>
                You can book a free diagnostic assessment to understand your child&apos;s current
                level or book a free trial class directly.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap">
          <div className="final-card">
            <div className="final-img">
              <div aria-hidden="true" className="final-art">
                <svg className="fa-spark" viewBox="0 0 24 24">
                  <path
                    d="M12 0l2.2 8.3L22 5.6l-5.3 6.4L24 16l-8.6-.6L12 24l-3.4-8.6L0 16l7.3-4L2 5.6l7.8 2.7Z"
                    fill="#F7A23B"
                  />
                </svg>
                <div className="fa-stat fa-stat--1">
                  <b>CBSE &amp; ICSE</b>
                  <span>Board-aligned learning</span>
                </div>
                <div className="fa-stat fa-stat--2">
                  <b>Classes 2 to 10</b>
                  <span>Maths, English &amp; Science</span>
                </div>
                <div className="fa-stat fa-stat--3">
                  <b>1:1 or 4 to 6</b>
                  <span>Live 60-minute classes</span>
                </div>
              </div>
              <img
                alt="Happy Indian student learning online"
                src="/images/cta/lady_image.webp"
                loading="lazy"
              />
            </div>
            <div className="final-txt">
              <h2>Ready to Get Started?</h2>
              <p>
                Book a free trial class or diagnostic assessment for Maths, English and Science across
                Classes 2 to 10 in CBSE and ICSE.
              </p>
              <div className="final-actions">
                <Link className="btn btn-hi" href="/in/free-trial">
                  Book Free Trial
                </Link>
                <Link className="btn btn-wa" href="/in/free-assessment">
                  Free Assessment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ExamPrepInteractions unit="Year" />
    </div>
  );
}
