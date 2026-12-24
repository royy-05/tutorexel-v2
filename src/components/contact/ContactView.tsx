"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { Mail, Clock, CheckCircle, MapPin } from "lucide-react";
import RegionLink from "@/components/shared/RegionLink";
import { pushUTMToGHL } from "@/utils/utm";
import { trackContactSubmit } from "@/utils/analytics";
import { getRegionConfig, COMPANY_ADDRESS, type RegionCode } from "@/data/regions";
import { isValidIndianMobile } from "@/lib/form-validation";
import { getAttributionForSubmit } from "@/lib/attribution";
import LeadForm from "@/components/forms/LeadForm";
import { AU_CONTACT_COPY } from "@/data/copy/au-contact";
import { US_CONTACT_COPY } from "@/data/copy/us-contact";
import { CA_CONTACT_COPY } from "@/data/copy/ca-contact";
import { NZ_CONTACT_COPY } from "@/data/copy/nz-contact";
import "@/app/contact/contact.css";

const phonePrefixes: Record<RegionCode, string> = {
  au: "+61 ",
  us: "+1 ",
  ca: "+1 ",
  nz: "+64 ",
  in: "+91 ",
};

const hearAboutOptions = [
  "Google Search",
  "Facebook",
  "Instagram",
  "Friend / Family Referral",
  "School Recommendation",
  "Other",
];

const interests = [
  "Maths Tutoring",
  "English Tutoring",
  "Science Tutoring",
  "Piano Lessons",
  "Guitar Lessons",
];

const inAfterSubmitSteps = [
  "We review your enquiry and match your inquiry with the right subject team.",
  "We help schedule a free diagnostic assessment or free trial class in IST.",
  "Your child attends a 60-minute live online trial class.",
  "You receive diagnostic feedback and recommended focus areas.",
  "Choose a Group Class (4 to 6 students) or One-to-One Class plan when you are ready.",
];

const afterSubmitSteps = [
  "We review your form and match your child with the right tutor (within 24 hours).",
  "We schedule a free assessment to understand your child's current level.",
  "Your child attends their first free trial class.",
  "You receive a detailed assessment report and personalised learning plan.",
  "If you are happy, we begin regular sessions. No obligation until you decide.",
];

export default function ContactView({ region }: { region: RegionCode }) {
  const isAu = region === "au";
  const isUs = region === "us";
  const isCa = region === "ca";
  const isNz = region === "nz";
  const isIn = region === "in";
  const regConfig = getRegionConfig(region);

  const yearLevels = isAu
    ? AU_CONTACT_COPY.form.yearLevels
    : isCa
    ? CA_CONTACT_COPY.form.grades
    : isNz
    ? NZ_CONTACT_COPY.form.yearLevels
    : regConfig.yearLevels.map((lvl) => `${regConfig.yearLabel} ${lvl}`);

  const activeInterests = isAu
    ? AU_CONTACT_COPY.form.interests
    : isUs
    ? US_CONTACT_COPY.form.subjects
    : isCa
    ? CA_CONTACT_COPY.form.helpWithOptions
    : isNz
    ? NZ_CONTACT_COPY.form.helpOptions
    : interests;

  const activeHearAbout = isAu
    ? AU_CONTACT_COPY.form.hearAboutOptions
    : isUs
    ? US_CONTACT_COPY.form.hearAboutOptions
    : isCa
    ? CA_CONTACT_COPY.form.hearAboutOptions
    : isNz
    ? NZ_CONTACT_COPY.form.hearAboutOptions
    : hearAboutOptions;

  const activeSteps = isAu
    ? AU_CONTACT_COPY.whatHappensNext.steps
    : isUs
    ? US_CONTACT_COPY.whatHappensNext.steps
    : isCa
    ? CA_CONTACT_COPY.whatHappensNext.steps
    : isNz
    ? NZ_CONTACT_COPY.whatHappensNext.steps
    : isIn
    ? inAfterSubmitSteps
    : afterSubmitSteps;

  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: isUs || isCa || isNz ? "" : (phonePrefixes[region] || "+61 "),
    childName: "",
    yearLevel: "",
    board: isIn ? "CBSE" : "",
    whatsappOptIn: false,
    interests: [] as string[],
    hearAbout: "",
    message: "",
    agreedTerms: false,
    website: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    if (isIn && !isValidIndianMobile(formData.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number (+91).");
      return;
    }

    setSubmitting(true);
    try {
      const attribution = getAttributionForSubmit(region);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...attribution, ...formData, region }),
      });

      if (res.ok) {
        pushUTMToGHL(formData.email);
        trackContactSubmit(formData.interests);
        setSubmitting(false);
        setSubmitted(true);
      } else {
        const errorData = await res.json().catch(() => ({}));
        console.error("Contact submit failed:", res.status, errorData);
        setSubmitting(false);
        alert("Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Contact submit exception:", err);
      setSubmitting(false);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <>
      <section className="contact-banner">
        <div className="contact-banner__decoration contact-banner__decoration--left">
          <Image
            src="/images/about/left-line.webp"
            alt=""
            width={200}
            height={200}
            className="contact-banner__curve contact-banner__curve--1"
          />
        </div>
        <div className="contact-banner__decoration contact-banner__decoration--right">
          <Image
            src="/images/about/star-design.webp"
            alt=""
            width={200}
            height={200}
            className="contact-banner__curve contact-banner__curve--4"
          />
          <Image
            src="/images/about/right-line.webp"
            alt=""
            width={200}
            height={200}
            className="contact-banner__curve contact-banner__curve--3"
          />
        </div>

        <div className="container">
          <div className="contact-banner__content">
            <h1 className="contact-banner__title">
              {isAu ? (
                <>
                  Contact Us:{" "}
                  <span className="contact-banner__title-highlight">
                    Book a Free Online Tutoring Trial
                  </span>
                  , Australia
                  <span className="contact-banner__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
                  </span>
                </>
              ) : isUs ? (
                <>
                  Contact Us:{" "}
                  <span className="contact-banner__title-highlight">
                    Book a Free Online Tutoring Trial
                  </span>
                  , USA
                  <span className="contact-banner__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
                  </span>
                </>
              ) : isCa ? (
                <>
                  Contact Us:{" "}
                  <span className="contact-banner__title-highlight">
                    Book a Free Online Tutoring Trial
                  </span>
                  , Canada
                  <span className="contact-banner__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
                  </span>
                </>
              ) : isNz ? (
                <>
                  Contact Us:{" "}
                  <span className="contact-banner__title-highlight">
                    Book a Free Online Tutoring Trial
                  </span>
                  , NZ
                  <span className="contact-banner__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
                  </span>
                </>
              ) : (
                <>
                  Thinking of{" "}
                  <span className="contact-banner__title-highlight">
                    Excelling Your Child?
                  </span>
                  <span className="contact-banner__title-star">
                    <Image src="/images/banner/Vector-2.webp" alt="" aria-hidden="true" width={20} height={20} />
                  </span>
                </>
              )}
            </h1>
            <p className="contact-banner__subtitle">
              {isAu
                ? AU_CONTACT_COPY.hero.subtitle
                : isUs
                ? US_CONTACT_COPY.hero.subtitle
                : isCa
                ? CA_CONTACT_COPY.hero.subtitle
                : isNz
                ? NZ_CONTACT_COPY.hero.subtitle
                : "Fill out the form below and we will get back to you. Or reach out directly via email or WhatsApp"}
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-section__grid">
            <div className="contact-info">
              <div className="contact-info__cards">
                <div className="contact-info-card">
                  <div className="contact-info-card__icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="contact-info-card__label">
                      {isAu ? AU_CONTACT_COPY.details.emailLabel : "Email Us"}
                    </p>
                    <p className="contact-info-card__value">
                      <a href={isAu ? AU_CONTACT_COPY.details.emailHref : isNz ? NZ_CONTACT_COPY.contactDetails.emailLink : "mailto:info@tutorexel.com"}>
                        {isAu ? AU_CONTACT_COPY.details.email : isNz ? NZ_CONTACT_COPY.contactDetails.email : "info@tutorexel.com"}
                      </a>
                    </p>
                  </div>
                </div>

                {(region === "au" || region === "us" || isNz) && (
                  <div className="contact-info-card">
                    <div className="contact-info-card__icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 13.81c-.25.71-1.49 1.37-2.05 1.41-.56.04-1.08.28-3.56-.74-2.98-1.23-4.84-4.27-4.98-4.47-.15-.2-1.19-1.58-1.19-3.02s.75-2.14 1.02-2.44c.27-.3.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.57.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.14 1.02 2.11 1.33 2.41 1.48.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.12.08.71-.17 1.42z" />
                      </svg>
                    </div>
                    <div>
                      <p className="contact-info-card__label">
                        {isAu ? AU_CONTACT_COPY.details.whatsappLabel : isUs ? US_CONTACT_COPY.details.whatsappLabel : isNz ? "Message us on WhatsApp" : "Message Us on WhatsApp"}
                      </p>
                      <p className="contact-info-card__value">
                        <a href={isAu ? AU_CONTACT_COPY.details.whatsappHref : isNz ? NZ_CONTACT_COPY.contactDetails.whatsappLink : regConfig.phone ? `https://wa.me/${regConfig.phone.replace(/[^0-9]/g, "")}` : "#"}>
                          {isAu ? AU_CONTACT_COPY.details.whatsappText : isNz ? NZ_CONTACT_COPY.contactDetails.whatsappNumber : regConfig.phone}
                        </a>
                      </p>
                    </div>
                  </div>
                )}

                {region === "ca" && (
                  <div className="contact-info-card">
                    <div className="contact-info-card__icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 13.81c-.25.71-1.49 1.37-2.05 1.41-.56.04-1.08.28-3.56-.74-2.98-1.23-4.84-4.27-4.98-4.47-.15-.2-1.19-1.58-1.19-3.02s.75-2.14 1.02-2.44c.27-.3.59-.37.78-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.57.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.78 1.28 1.67 2.07 1.14 1.02 2.11 1.33 2.41 1.48.3.15.47.13.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.01.96.3.15.49.22.56.34.08.12.08.71-.17 1.42z" />
                      </svg>
                    </div>
                    <div>
                      <p className="contact-info-card__label">Message Us on WhatsApp</p>
                      <p className="contact-info-card__value">
                        <a href={CA_CONTACT_COPY.contactDetails.whatsapp.href} target="_blank" rel="noopener noreferrer">
                          {CA_CONTACT_COPY.contactDetails.whatsapp.value}
                        </a>
                      </p>
                    </div>
                  </div>
                )}

                <div className="contact-info-card">
                  <div className="contact-info-card__icon">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="contact-info-card__label">
                      {isAu
                        ? AU_CONTACT_COPY.details.replyTimeLabel
                        : isUs
                        ? US_CONTACT_COPY.details.replyTimeLabel
                        : isCa
                        ? CA_CONTACT_COPY.contactDetails.replyTime.label
                        : isNz
                        ? "Reply Time"
                        : "Response Time"}
                    </p>
                    <p className="contact-info-card__value">
                      {isAu
                        ? AU_CONTACT_COPY.details.replyTime
                        : isUs
                        ? US_CONTACT_COPY.details.replyTimeText
                        : isCa
                        ? CA_CONTACT_COPY.contactDetails.replyTime.value
                        : isNz
                        ? NZ_CONTACT_COPY.contactDetails.replyTime
                        : isIn
                        ? "Support available during IST hours"
                        : "We typically respond within 24 hours"}
                    </p>
                  </div>
                </div>

                {isAu && (
                  <div className="contact-info-card">
                    <div className="contact-info-card__icon">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="contact-info-card__label">
                        {AU_CONTACT_COPY.details.addressLabel}
                      </p>
                      <p className="contact-info-card__value">
                        {COMPANY_ADDRESS}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="contact-form-card">
              {!isIn ? (
                <>
                  <h2 className="contact-form-card__title">
                    {isAu
                      ? AU_CONTACT_COPY.form.h2
                      : isUs
                      ? US_CONTACT_COPY.form.title
                      : isCa
                      ? CA_CONTACT_COPY.form.title
                      : isNz
                      ? NZ_CONTACT_COPY.form.title
                      : "Got a Question?"}
                  </h2>
                  <p className="contact-form-card__subtitle">
                    {isAu
                      ? AU_CONTACT_COPY.form.subtitle
                      : isUs
                      ? US_CONTACT_COPY.form.subtitle
                      : isCa
                      ? CA_CONTACT_COPY.form.subtitle
                      : isNz
                      ? NZ_CONTACT_COPY.form.subtitle
                      : "Ask us anything about lessons, plans or the free trial. We will reply within 24 hours."}
                  </p>
                  <LeadForm
                    submitType="contact"
                    region={region}
                    variant="contact"
                    submitLabel={
                      isAu
                        ? AU_CONTACT_COPY.form.submitButton
                        : isUs
                        ? US_CONTACT_COPY.form.submitButtonText
                        : isCa
                        ? CA_CONTACT_COPY.form.submitButtonText
                        : isNz
                        ? NZ_CONTACT_COPY.form.submitButton
                        : "Book Your Free Trial Class"
                    }
                    footerNote={
                      <p className="contact-form__terms">
                        {isCa ? (
                          <>
                            {CA_CONTACT_COPY.form.termsConsentPrefix}
                            <RegionLink href="/terms" region={region}>
                              {CA_CONTACT_COPY.form.termsLinkText}
                            </RegionLink>
                            {CA_CONTACT_COPY.form.termsConsentMiddle}
                            <RegionLink href="/privacy" region={region}>
                              {CA_CONTACT_COPY.form.privacyLinkText}
                            </RegionLink>
                            {CA_CONTACT_COPY.form.termsConsentSuffix}
                          </>
                        ) : (
                          <>
                            By submitting this form, you agree to our{" "}
                            <RegionLink href="/terms" region={region}>Terms &amp; Conditions</RegionLink> and{" "}
                            <RegionLink href="/privacy" region={region}>Privacy Policy</RegionLink>.
                          </>
                        )}
                      </p>
                    }
                  />
                </>
              ) : submitted ? (
                <div className="contact-form-success">
                  <div className="contact-form-success__icon">
                    <CheckCircle size={48} />
                  </div>
                  <h2 className="contact-form-success__title">Thank You!</h2>
                  <p className="contact-form-success__message">
                    Your inquiry has been submitted successfully. Our team will contact you within 2 hours during business hours.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="contact-form-card__title">
                    {isAu
                      ? AU_CONTACT_COPY.form.h2
                      : isUs
                      ? US_CONTACT_COPY.form.title
                      : isCa
                      ? CA_CONTACT_COPY.form.title
                      : isNz
                      ? NZ_CONTACT_COPY.form.title
                      : "Want to Make Inquiry?"}
                  </h2>
                  <p className="contact-form-card__subtitle">
                    {isAu
                      ? AU_CONTACT_COPY.form.subtitle
                      : isUs
                      ? US_CONTACT_COPY.form.subtitle
                      : isCa
                      ? CA_CONTACT_COPY.form.subtitle
                      : isNz
                      ? NZ_CONTACT_COPY.form.subtitle
                      : "Have a question or need assistance? Fill out the form below, and we'll get back to you as soon as possible."}
                  </p>

                  <form onSubmit={handleSubmit}>
                    <div style={{ position: "absolute", left: "-9999px", opacity: 0, height: 0, width: 0, pointerEvents: "none" }} aria-hidden="true">
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={formData.website}
                        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      />
                    </div>
                    <div className="contact-form__grid">
                      <div className="contact-form__field">
                        {isIn && (
                          <label htmlFor="contact-parent-name" className="contact-form__label">
                            Parent&apos;s Full Name *
                          </label>
                        )}
                        <input
                          id="contact-parent-name"
                          type="text"
                          required
                          value={formData.parentName}
                          onChange={(e) =>
                            setFormData({ ...formData, parentName: e.target.value })
                          }
                          className="contact-form__input"
                          placeholder={
                            isAu
                              ? AU_CONTACT_COPY.form.parentNamePlaceholder
                              : isUs
                              ? US_CONTACT_COPY.form.parentNamePlaceholder
                              : isCa
                              ? CA_CONTACT_COPY.form.parentNamePlaceholder
                              : isIn
                              ? "e.g. Rahul Sharma"
                              : "Parent's Full Name *"
                          }
                        />
                      </div>

                      <div className="contact-form__field">
                        {isIn && (
                          <label htmlFor="contact-email" className="contact-form__label">
                            Email Address *
                          </label>
                        )}
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="contact-form__input"
                          placeholder={
                            isAu
                              ? AU_CONTACT_COPY.form.emailPlaceholder
                              : isUs
                              ? US_CONTACT_COPY.form.emailPlaceholder
                              : isCa
                              ? CA_CONTACT_COPY.form.emailPlaceholder
                              : isIn
                              ? "e.g. rahul@example.com"
                              : "Email Address *"
                          }
                        />
                      </div>

                      <div className="contact-form__field">
                        {isIn && (
                          <label htmlFor="contact-phone" className="contact-form__label">
                            Phone / WhatsApp (+91) *
                          </label>
                        )}
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="contact-form__input"
                          placeholder={
                            isAu
                              ? AU_CONTACT_COPY.form.phonePlaceholder
                              : isUs
                              ? US_CONTACT_COPY.form.phonePlaceholder
                              : isCa
                              ? CA_CONTACT_COPY.form.mobilePlaceholder
                              : isNz
                              ? NZ_CONTACT_COPY.form.placeholders.phone
                              : isIn
                              ? "+91 98765 43210"
                              : "Phone / WhatsApp Number *"
                          }
                        />
                      </div>

                      <div className="contact-form__field">
                        {isIn && (
                          <label htmlFor="contact-child-name" className="contact-form__label">
                            Child&apos;s Full Name *
                          </label>
                        )}
                        <input
                          id="contact-child-name"
                          type="text"
                          required
                          value={formData.childName}
                          onChange={(e) =>
                            setFormData({ ...formData, childName: e.target.value })
                          }
                          className="contact-form__input"
                          placeholder={
                            isAu
                              ? AU_CONTACT_COPY.form.childNamePlaceholder
                              : isUs
                              ? US_CONTACT_COPY.form.childNamePlaceholder
                              : isCa
                              ? CA_CONTACT_COPY.form.childNamePlaceholder
                              : isIn
                              ? "e.g. Aarav"
                              : "Child's Full Name *"
                          }
                        />
                      </div>
                    </div>

                    <div className="contact-form__field contact-form__field--full">
                      <label className="contact-form__label">
                        {isAu
                          ? AU_CONTACT_COPY.form.yearLevelLabel
                          : isUs
                          ? US_CONTACT_COPY.form.gradeLabel
                          : isCa
                          ? CA_CONTACT_COPY.form.gradeLabel
                          : `Child's ${regConfig.yearLabel} Level *`}
                      </label>
                      <div className="contact-form__year-chips">
                        {yearLevels.map((lvl) => (
                          <button
                            type="button"
                            key={lvl}
                            className={`contact-form__chip ${
                              formData.yearLevel === lvl
                                ? "contact-form__chip--active"
                                : ""
                            }`}
                            onClick={() =>
                              setFormData({ ...formData, yearLevel: lvl })
                            }
                          >
                            {lvl}
                          </button>
                        ))}
                      </div>
                    </div>

                    {isIn && (
                      <div className="contact-form__field contact-form__field--full">
                        <label className="contact-form__label">
                          Curriculum Board *
                        </label>
                        <select
                          required
                          value={formData.board}
                          onChange={(e) =>
                            setFormData({ ...formData, board: e.target.value })
                          }
                          className="contact-form__select"
                        >
                          <option value="" disabled>
                            Select Board
                          </option>
                          <option value="CBSE">CBSE</option>
                          <option value="ICSE">ICSE</option>
                        </select>
                      </div>
                    )}

                    <div className="contact-form__field contact-form__field--full">
                      <label className="contact-form__label">
                        {isAu
                          ? AU_CONTACT_COPY.form.interestsLabel
                          : isUs
                          ? US_CONTACT_COPY.form.helpWithLabel
                          : isCa
                          ? CA_CONTACT_COPY.form.helpWithLabel
                          : isNz
                          ? "What Would You Like Help With? * (select all that apply)"
                          : "Area(s) of Interest * (Select all that apply)"}
                      </label>
                      <div className="contact-form__interests-grid">
                        {activeInterests.map((interest) => (
                          <label
                            key={interest}
                            className="contact-form__checkbox-label"
                          >
                            <input
                              type="checkbox"
                              checked={formData.interests.includes(interest)}
                              onChange={() => handleInterestToggle(interest)}
                              className="contact-form__checkbox"
                            />
                            <span>{interest}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="contact-form__field contact-form__field--full">
                      <select
                        value={formData.hearAbout}
                        onChange={(e) =>
                          setFormData({ ...formData, hearAbout: e.target.value })
                        }
                        className="contact-form__select"
                      >
                        <option value="">
                          {isAu
                            ? AU_CONTACT_COPY.form.hearAboutDefault
                            : isUs
                            ? US_CONTACT_COPY.form.hearAboutPlaceholder
                            : isCa
                            ? CA_CONTACT_COPY.form.hearAboutPlaceholder
                            : "How did you hear about us?"}
                        </option>
                        {activeHearAbout.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="contact-form__field contact-form__field--full">
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="contact-form__textarea"
                        placeholder={
                          isAu
                            ? AU_CONTACT_COPY.form.messagePlaceholder
                            : isUs
                            ? US_CONTACT_COPY.form.messagePlaceholder
                            : isCa
                            ? CA_CONTACT_COPY.form.messagePlaceholder
                            : isNz
                            ? NZ_CONTACT_COPY.form.placeholders.message
                            : "Your Message (How Can We Help You?) *"
                        }
                      />
                    </div>

                    {isIn && (
                      <div className="contact-form__field contact-form__field--full" style={{ marginBottom: "16px" }}>
                        <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px", cursor: "pointer", color: "#4b5563" }}>
                          <input
                            type="checkbox"
                            checked={formData.whatsappOptIn}
                            onChange={(e) =>
                              setFormData({ ...formData, whatsappOptIn: e.target.checked })
                            }
                            style={{ width: "16px", height: "16px", cursor: "pointer" }}
                          />
                          <span>I agree to receive enquiry and class updates on WhatsApp (optional).</span>
                        </label>
                      </div>
                    )}

                    <button type="submit" className="contact-form__submit" disabled={submitting}>
                      {submitting
                        ? "Sending..."
                        : isAu
                        ? AU_CONTACT_COPY.form.submitButton
                        : isUs
                        ? US_CONTACT_COPY.form.submitButtonText
                        : isCa
                        ? CA_CONTACT_COPY.form.submitButtonText
                        : isNz
                        ? NZ_CONTACT_COPY.form.submitButton
                        : isIn
                        ? "Submit Enquiry"
                        : "Book Your Free Trial Class"}
                    </button>

                    <p className="contact-form__terms">
                      {isCa ? (
                        <>
                          {CA_CONTACT_COPY.form.termsConsentPrefix}
                          <RegionLink href="/terms" region={region}>
                            {CA_CONTACT_COPY.form.termsLinkText}
                          </RegionLink>
                          {CA_CONTACT_COPY.form.termsConsentMiddle}
                          <RegionLink href="/privacy" region={region}>
                            {CA_CONTACT_COPY.form.privacyLinkText}
                          </RegionLink>
                          {CA_CONTACT_COPY.form.termsConsentSuffix}
                        </>
                      ) : (
                        <>
                          By submitting this form, you agree to our{" "}
                          <RegionLink href="/terms" region={region}>Terms &amp; Conditions</RegionLink> and{" "}
                          <RegionLink href="/privacy" region={region}>Privacy Policy</RegionLink>.
                        </>
                      )}
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="contact-after">
        <div className="contact-after__bg"></div>
        <div className="contact-after__overlay"></div>
        <div className="container">
          <h2 className="contact-after__title">
            {isAu
              ? AU_CONTACT_COPY.whatHappensNext.h2
              : isUs
              ? US_CONTACT_COPY.whatHappensNext.title
              : isCa
              ? CA_CONTACT_COPY.whatHappensNext.title
              : isNz
              ? NZ_CONTACT_COPY.whatHappensNext.title
              : "After You Submit"}
          </h2>
          <div className="contact-after__grid">
            <div className="contact-after__image">
              <Image
                src="/images/contact/contact_after_submit_image.webp"
                alt="Mother and child studying together"
                width={600}
                height={400}
              />
            </div>

            <div className="contact-after__card">
              <ol className="contact-after__steps">
                {activeSteps.map((step, i) => (
                  <li key={i} className="contact-after__step">
                    {isAu ? (
                      <span
                        className="contact-after__step-icon"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          background: "#E56031",
                          color: "#fff",
                          fontSize: "13px",
                          fontWeight: "700",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        {i + 1}
                      </span>
                    ) : isUs ? (
                      <span
                        className="contact-after__step-num"
                        style={{
                          minWidth: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          background: "#22C55E",
                          color: "#fff",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "600",
                          fontSize: "13px",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        {i + 1}
                      </span>
                    ) : isCa ? (
                      <span
                        className="contact-after__step-icon"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                          fontSize: "1rem",
                          flexShrink: 0,
                        }}
                      >
                        {i + 1}.
                      </span>
                    ) : isNz ? (
                      <span
                        className="contact-after__step-icon"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                          fontSize: "1.1rem",
                          color: "#E56031",
                          flexShrink: 0,
                        }}
                      >
                        {i + 1}.
                      </span>
                    ) : (
                      <span className="contact-after__step-icon">
                        <CheckCircle size={22} />
                      </span>
                    )}
                    <span className="contact-after__step-text">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
