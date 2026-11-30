/* eslint-disable @next/next/no-img-element */
import { buildMetadata } from "@/utils/seo";
import Link from "next/link";
import ExamPrepInteractions from "@/components/exam-prep/ExamPrepInteractions";
import "@/app/(au)/online-tutoring/online-tutoring.css";

export const metadata = buildMetadata({
  path: "/online-tutoring",
  region: "in",
});

const cities = [
  { name: "Delhi NCR", slug: "/in/online-tutoring/delhi-ncr", highlight: "CBSE & ICSE tutoring across Delhi, Noida, Gurugram, Faridabad and Ghaziabad." },
  { name: "Mumbai", slug: "/in/online-tutoring/mumbai", highlight: "Top online educators for Mumbai students across South Mumbai, Suburbs and Navi Mumbai." },
  { name: "Bengaluru", slug: "/in/online-tutoring/bengaluru", highlight: "Personalised STEM, Maths and English tuition for families across Bengaluru tech hubs." },
  { name: "Hyderabad", slug: "/in/online-tutoring/hyderabad", highlight: "Curriculum-aligned tuition for CBSE, ICSE and foundation programmes in Hyderabad." },
  { name: "Chandigarh", slug: "/in/online-tutoring/chandigarh", highlight: "Quality live academic coaching for students across the City Beautiful." },
  { name: "Mohali", slug: "/in/online-tutoring/mohali", highlight: "Dedicated school tutoring and Olympiad preparation for students in Mohali." },
  { name: "Pune", slug: "/in/online-tutoring/pune", highlight: "Structured tuition supporting Pune students in CBSE and ICSE board schools." },
  { name: "Chennai", slug: "/in/online-tutoring/chennai", highlight: "Conceptual clarity and rigorous board exam prep for Chennai students." },
  { name: "Kolkata", slug: "/in/online-tutoring/kolkata", highlight: "Expert Maths, English and Science classes for Kolkata ICSE and CBSE learners." },
  { name: "Ahmedabad", slug: "/in/online-tutoring/ahmedabad", highlight: "Live interactive online tutoring tailored for students in Ahmedabad." },
  { name: "Jaipur", slug: "/in/online-tutoring/jaipur", highlight: "Structured foundation courses and school exam revision for Jaipur families." },
  { name: "Lucknow", slug: "/in/online-tutoring/lucknow", highlight: "Experienced educators delivering board-aligned lessons across Lucknow." },
  { name: "Surat", slug: "/in/online-tutoring/surat", highlight: "High quality Maths and Science tutoring for school students in Surat." },
  { name: "Indore", slug: "/in/online-tutoring/indore", highlight: "Personalised online classes and diagnostic evaluations for Indore students." },
  { name: "Ludhiana", slug: "/in/online-tutoring/ludhiana", highlight: "Focused tuition supporting Classes 2 to 10 school curriculum in Ludhiana." },
];

export default function InOnlineTutoringHubPage() {
  return (
    <div className="xp xp-us-hub">
      <section className="hub-hero">
        <div className="wrap hub-hero-in">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/in">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Online Tutoring</span>
          </nav>
          <div className="pill-tag">
            <span className="pill-dot"></span>
            Pan-India Live Online Classes
          </div>
          <h1>
            Online Tutoring in India <span className="hl">by City</span>
          </h1>
          <p className="lead">
            Live interactive Maths, English and Science tutoring for Classes 2 to 10 across 15 major Indian cities.
          </p>
          <div className="hero-cta">
            <Link href="/in/free-trial" className="btn btn-primary">
              Book Free Trial
            </Link>
            <Link href="/in/free-assessment" className="btn btn-secondary">
              Free Assessment
            </Link>
          </div>
        </div>
      </section>

      <section className="section hub-exams">
        <div className="wrap">
          <div className="sec-head">
            <span className="sec-tag">Cities Covered</span>
            <h2>Select Your City</h2>
            <p>Our online tutoring runs nationwide with convenient batch timings in Indian Standard Time.</p>
          </div>
          <div className="exam-grid">
            {cities.map((city) => (
              <div key={city.name} className="exam-card">
                <span className="ec-badge">India</span>
                <h3>{city.name}</h3>
                <p className="ec-desc">{city.highlight}</p>
                <Link href={city.slug} className="ec-link">
                  View Tutoring in {city.name} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ExamPrepInteractions />
    </div>
  );
}
