"use client";

import { useState, useEffect } from "react";
import { Send } from "lucide-react";
import { getRegionConfig, type RegionCode } from "@/data/regions";
import { MERITHUB_ASSESSMENT_URL } from "@/lib/constants";
import { getAttributionForSubmit } from "@/lib/attribution";
import { trackLead } from "@/lib/track";
import { isInvalidTokenError, useFormToken } from "@/components/forms/useFormToken";
import TurnstileWidget from "@/components/forms/TurnstileWidget";

export type LeadSubmitType = "free_assessment" | "mock_test" | "contact";

export interface LeadFormProps {
  submitType: LeadSubmitType;
  region: RegionCode;
  variant?: "assessment" | "contact" | "modal";
  yearOptions?: string[];
  defaultYear?: string;
  subjectOptions?: string[];
  submitLabel?: string;
  thankYouTitle?: string;
  thankYouMessage?: string;
  thankYouCtaLabel?: string;
  source?: string;
  footerNote?: React.ReactNode;
  onSuccess?: (info: { yearLevel?: string; subject?: string }) => void;
}

const PHONE_PREFIXES: Record<RegionCode, string> = {
  au: "+61 ",
  us: "+1 ",
  ca: "+1 ",
  nz: "+64 ",
  in: "+91 ",
};

export default function LeadForm({
  submitType,
  region,
  variant = "assessment",
  yearOptions = [],
  defaultYear = "",
  subjectOptions = [],
  submitLabel,
  thankYouTitle,
  thankYouMessage,
  thankYouCtaLabel,
  source,
  footerNote,
  onSuccess,
}: LeadFormProps) {
  const regConfig = getRegionConfig(region);
  const isContact = submitType === "contact";

  const [parentName, setParentName] = useState("");
  const [phone, setPhone] = useState(PHONE_PREFIXES[region] || "+61 ");
  const [email, setEmail] = useState("");
  const [yearLevel, setYearLevel] = useState(defaultYear);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const { ensureSubmitToken, refreshFormToken } = useFormToken();

  useEffect(() => {
    if (defaultYear) {
      setYearLevel(defaultYear);
    }
  }, [defaultYear]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanName = parentName.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || cleanName.length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    const digitCount = (cleanPhone.match(/\d/g) || []).length;
    if (digitCount < 7 || digitCount > 15) {
      setErrorMsg("Please enter a valid phone number (7 to 15 digits).");
      return;
    }
    if (isContact) {
      if (!message.trim()) {
        setErrorMsg("Please enter your message.");
        return;
      }
    } else if (!yearLevel) {
      setErrorMsg(`Please select your child's ${regConfig.yearLabel.toLowerCase()} level.`);
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    const attribution = getAttributionForSubmit(region);
    const endpoint = isContact ? "/api/contact" : "/api/free-assessment";

    try {
      const activeToken = await ensureSubmitToken();
      const buildPayload = (tok: typeof activeToken) => {
        const tokenFields = {
          ...(tok ? { t: tok.t, s: tok.s } : {}),
          ...(turnstileToken ? { "cf-turnstile-response": turnstileToken } : {}),
        };
        return isContact
          ? {
              ...attribution,
              ...tokenFields,
              submitType,
              region,
              parentName: cleanName,
              phone: cleanPhone,
              email: cleanEmail,
              message: message.trim(),
              website,
              ...(source ? { source } : {}),
            }
          : {
              ...attribution,
              ...tokenFields,
              submitType,
              region,
              parentName: cleanName,
              phone: cleanPhone,
              email: cleanEmail,
              yearLevel,
              ...(subject ? { subject } : {}),
              website,
              ...(source ? { source } : {}),
            };
      };

      let res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildPayload(activeToken)),
      });

      let resData = await res.json().catch(() => ({}));
      if (isInvalidTokenError(res.status, resData)) {
        const retryToken = await refreshFormToken(true);
        if (retryToken) {
          res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(buildPayload(retryToken)),
          });
          resData = await res.json().catch(() => ({}));
        }
      }

      if (!res.ok) {
        if (res.status === 400) {
          void refreshFormToken();
        }
        throw new Error(resData.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
      if (!website.trim() && !resData.spam) {
        if (region !== "in") {
          trackLead(submitType, {
            region,
            year_level: isContact ? undefined : yearLevel,
          });
        }
        onSuccess?.({
          yearLevel: isContact ? undefined : yearLevel,
          subject: subject || undefined,
        });
      }
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    if (isContact) {
      return (
        <div className="contact-form-success">
          <h2 className="contact-form-success__title">
            {thankYouTitle || "Thank You!"}
          </h2>
          <p className="contact-form-success__message">
            {thankYouMessage ||
              "Your inquiry has been submitted successfully. Our team will contact you within 24 hours during business hours."}
          </p>
        </div>
      );
    }

    const ctaHref = MERITHUB_ASSESSMENT_URL;
    const ctaText =
      thankYouCtaLabel ||
      (submitType === "mock_test"
        ? "Take your free mock test"
        : "Take your free assessment test");

    if (variant === "modal") {
      return (
        <div className="mt-done">
          <div className="mt-modal-icon mt-modal-icon-success">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
          <h2>{thankYouTitle || "You Are All Set!"}</h2>
          <p>
            {thankYouMessage ||
              "Your details are saved and we have sent the link to your email. Click below to start now."}
          </p>
          <a
            className="mt-btn mt-btn-primary"
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: "100%" }}
          >
            {ctaText}
          </a>
        </div>
      );
    }

    return (
      <div
        style={{
          textAlign: "center",
          padding: "24px 16px",
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          borderRadius: "12px",
        }}
      >
        <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#14532d", marginBottom: "8px" }}>
          {thankYouTitle || "Thank You! You Are Ready to Begin"}
        </h3>
        <p style={{ fontSize: "15px", color: "#166534", marginBottom: "18px", lineHeight: 1.5 }}>
          {thankYouMessage ||
            "Your free assessment is unlocked and we have emailed you a copy of the link."}
        </p>
        <a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="assessment-form__submit"
          style={{ display: "inline-flex", width: "auto", padding: "12px 24px", textDecoration: "none" }}
        >
          {ctaText}
        </a>
      </div>
    );
  }

  const honeypotInput = (
    <div
      style={{
        position: "absolute",
        left: "-9999px",
        opacity: 0,
        height: 0,
        width: 0,
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />
    </div>
  );

  if (variant === "modal") {
    return (
      <form className="mt-form" onSubmit={handleSubmit} noValidate>
        {honeypotInput}
        <label htmlFor="lf-modal-name">
          Parent name
          <input
            id="lf-modal-name"
            name="parentName"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            required
          />
        </label>

        <label htmlFor="lf-modal-email">
          Email address
          <input
            id="lf-modal-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <div className="mt-row2">
          <label htmlFor="lf-modal-phone">
            WhatsApp / Phone
            <input
              id="lf-modal-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+61 4xx xxx xxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </label>

          <label htmlFor="lf-modal-year">
            {regConfig.yearLabel} level
            <select
              id="lf-modal-year"
              name="yearLevel"
              value={yearLevel}
              onChange={(e) => setYearLevel(e.target.value)}
              required
            >
              <option value="">Select</option>
              {yearOptions.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </label>
        </div>

        <TurnstileWidget onTokenChange={setTurnstileToken} />

        {errorMsg && <span className="mt-err">{errorMsg}</span>}

        <button className="mt-btn mt-btn-primary" type="submit" disabled={submitting}>
          {submitting ? "Unlocking..." : submitLabel || "Unlock Free Mock Tests"}
        </button>

        {footerNote || (
          <p className="mt-fine">
            Free. No credit card needed. We never share your details.
          </p>
        )}
      </form>
    );
  }

  if (variant === "contact") {
    return (
      <form onSubmit={handleSubmit}>
        {honeypotInput}
        <div className="contact-form__grid">
          <div className="contact-form__field">
            <label htmlFor="lf-contact-name" className="contact-form__label">
              Parent&apos;s Name *
            </label>
            <input
              id="lf-contact-name"
              type="text"
              required
              autoComplete="name"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              className="contact-form__input"
              placeholder="Parent's Full Name *"
            />
          </div>

          <div className="contact-form__field">
            <label htmlFor="lf-contact-phone" className="contact-form__label">
              WhatsApp / Phone *
            </label>
            <input
              id="lf-contact-phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="contact-form__input"
              placeholder="WhatsApp / Phone *"
            />
          </div>

          <div className="contact-form__field contact-form__field--full">
            <label htmlFor="lf-contact-email" className="contact-form__label">
              Email Address *
            </label>
            <input
              id="lf-contact-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="contact-form__input"
              placeholder="Email Address *"
            />
          </div>

          <div className="contact-form__field contact-form__field--full">
            <label htmlFor="lf-contact-message" className="contact-form__label">
              Message *
            </label>
            <textarea
              id="lf-contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="contact-form__textarea"
              placeholder="Your Message (Tell Us How We Can Help) *"
            />
          </div>
        </div>

        <TurnstileWidget onTokenChange={setTurnstileToken} />

        {errorMsg && (
          <p style={{ color: "#dc2626", fontSize: "14px", marginBottom: "12px" }}>
            {errorMsg}
          </p>
        )}

        <button type="submit" className="contact-form__submit" disabled={submitting}>
          {submitting ? "Sending..." : submitLabel || "Book Your Free Trial Class"}
        </button>

        {footerNote}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {honeypotInput}
      <div className="assessment-form__grid">
        <div className="assessment-form__field">
          <label htmlFor="lf-assess-name" className="assessment-form__label">
            Parent&apos;s Name *
          </label>
          <input
            id="lf-assess-name"
            type="text"
            required
            autoComplete="name"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            className="assessment-form__input"
            placeholder="e.g. Sarah Johnson"
          />
        </div>

        <div className="assessment-form__field">
          <label htmlFor="lf-assess-phone" className="assessment-form__label">
            WhatsApp / Phone *
          </label>
          <input
            id="lf-assess-phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="assessment-form__input"
            placeholder={`${PHONE_PREFIXES[region] || "+61 "}4XX XXX XXX`}
          />
        </div>

        <div className="assessment-form__field">
          <label htmlFor="lf-assess-email" className="assessment-form__label">
            Email *
          </label>
          <input
            id="lf-assess-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="assessment-form__input"
            placeholder="e.g. sarah@email.com"
          />
        </div>

        <div className="assessment-form__field">
          <label htmlFor="lf-assess-year" className="assessment-form__label">
            Child&apos;s {regConfig.yearLabel} Level *
          </label>
          <select
            id="lf-assess-year"
            required
            value={yearLevel}
            onChange={(e) => setYearLevel(e.target.value)}
            className="assessment-form__select"
          >
            <option value="" disabled>
              Select {regConfig.yearLabel} Level
            </option>
            {yearOptions.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {subjectOptions.length > 0 && (
          <div className="assessment-form__field assessment-form__field--full">
            <label htmlFor="lf-assess-subject" className="assessment-form__label">
              Subject (Optional)
            </label>
            <select
              id="lf-assess-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="assessment-form__select"
            >
              <option value="">Any / Optional</option>
              {subjectOptions.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <TurnstileWidget onTokenChange={setTurnstileToken} />

      {errorMsg && (
        <p style={{ color: "#dc2626", fontSize: "14px", marginTop: "12px" }}>
          {errorMsg}
        </p>
      )}

      <button type="submit" className="assessment-form__submit" disabled={submitting}>
        <Send size={16} />
        {submitting ? "Sending..." : submitLabel || "Book My Free Assessment"}
      </button>

      {footerNote}
    </form>
  );
}
