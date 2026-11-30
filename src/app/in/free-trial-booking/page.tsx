import { buildMetadata } from "@/utils/seo";
import { CALENDLY_URL } from "@/utils/externalLinks";
import IndiaFreeTrialForm from "@/components/free-trial/IndiaFreeTrialForm";
import "@/app/(au)/free-trial-booking/free-trial-booking.css";

export const metadata = buildMetadata({
  path: "/free-trial-booking",
  region: "in",
  noindex: true,
});

export default function FreeTrialBookingPage() {
  const inCalendlyUrl = process.env.NEXT_PUBLIC_IN_CALENDLY_URL;

  return (
    <section className="booking-page">
      <div className="booking-page__header">
        <h1 className="booking-page__title">Book Your Free Trial Class</h1>
        <p className="booking-page__subtitle">
          Select a convenient date and time for your child&apos;s interactive trial session.
        </p>
      </div>
      <div className="booking-page__widget-wrapper">
        {inCalendlyUrl ? (
          <iframe
            src={inCalendlyUrl}
            className="booking-page__iframe"
            title="Book a free trial class"
            loading="lazy"
            scrolling="no"
          />
        ) : (
          <div style={{ maxWidth: "560px", margin: "0 auto", padding: "20px 0" }}>
            <IndiaFreeTrialForm />
          </div>
        )}
      </div>
    </section>
  );
}
