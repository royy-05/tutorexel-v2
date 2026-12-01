"use client";

import { useState } from "react";
import { IN_TIME_SLOTS } from "@/data/in-time-slots";
import { isValidIndianMobile } from "@/lib/form-validation";

interface IndiaFreeTrialFormProps {
  onSuccess?: () => void;
  className?: string;
}

export default function IndiaFreeTrialForm({ onSuccess, className = "" }: IndiaFreeTrialFormProps) {
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "+91 ",
    yearLevel: "Class 2",
    board: "CBSE",
    subject: "Maths",
    slot: IN_TIME_SLOTS[0]?.time || "",
    whatsappOptIn: false,
    website: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const classOptions = [
    "Class 2",
    "Class 3",
    "Class 4",
    "Class 5",
    "Class 6",
    "Class 7",
    "Class 8",
    "Class 9",
    "Class 10",
  ];

  const subjectOptions = ["Maths", "English", "Science", "All three"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!isValidIndianMobile(formData.phone)) {
      setErrorMessage("Please enter a valid 10-digit Indian mobile number (+91).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/free-trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentName: formData.parentName,
          email: formData.email,
          phone: formData.phone,
          yearLevel: formData.yearLevel,
          board: formData.board,
          subject: formData.subject,
          preferredTime: formData.slot,
          whatsappOptIn: formData.whatsappOptIn,
          website: formData.website,
          region: "in",
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        if (onSuccess) {
          setTimeout(onSuccess, 3000);
        }
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || "Failed to book your trial. Please try again.");
      }
    } catch (err) {
      console.error("[IndiaFreeTrialForm] Error:", err);
      setErrorMessage("Something went wrong. Please check your network and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        className={`india-trial-success ${className}`}
        style={{
          background: "#f0fdf4",
          border: "1px solid #bbf7d0",
          borderRadius: "12px",
          padding: "32px 24px",
          textAlign: "center",
          maxWidth: "520px",
          margin: "0 auto",
        }}
      >
        <h3 style={{ color: "#166534", fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>
          Free Trial Class Requested
        </h3>
        <p style={{ color: "#15803d", fontSize: "15px", lineHeight: 1.5, margin: 0 }}>
          Thank you! We have received your request for <strong>{formData.yearLevel} ({formData.board})</strong>.
          Our team will contact you to confirm your preferred trial time slot.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`india-trial-form ${className}`}
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        padding: "24px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
        maxWidth: "520px",
        margin: "0 auto",
        textAlign: "left",
      }}
    >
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

      <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "16px", color: "#1a2e3b" }}>
        Book Your 1-Hour Free Trial
      </h3>

      {errorMessage && (
        <div style={{ background: "#fef2f2", color: "#dc2626", padding: "8px 12px", borderRadius: "6px", marginBottom: "14px", fontSize: "13px" }}>
          {errorMessage}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px", marginBottom: "12px" }}>
        <div>
          <label htmlFor="in-trial-parent" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "4px" }}>
            Parent Name *
          </label>
          <input
            id="in-trial-parent"
            type="text"
            required
            placeholder="e.g. Rahul Sharma"
            value={formData.parentName}
            onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
            style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" }}
          />
        </div>

        <div>
          <label htmlFor="in-trial-email" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "4px" }}>
            Email Address *
          </label>
          <input
            id="in-trial-email"
            type="email"
            required
            placeholder="e.g. rahul@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" }}
          />
        </div>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label htmlFor="in-trial-phone" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "4px" }}>
          Mobile Number (+91) *
        </label>
        <input
          id="in-trial-phone"
          type="tel"
          required
          placeholder="+91 98765 43210"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px", marginBottom: "12px" }}>
        <div>
          <label htmlFor="in-trial-class" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "4px" }}>
            Class *
          </label>
          <select
            id="in-trial-class"
            value={formData.yearLevel}
            onChange={(e) => setFormData({ ...formData, yearLevel: e.target.value })}
            style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px", background: "#fff" }}
          >
            {classOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="in-trial-board" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "4px" }}>
            Board *
          </label>
          <select
            id="in-trial-board"
            value={formData.board}
            onChange={(e) => setFormData({ ...formData, board: e.target.value })}
            style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px", background: "#fff" }}
          >
            <option value="CBSE">CBSE</option>
            <option value="ICSE">ICSE</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label htmlFor="in-trial-subject" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "4px" }}>
          Subject *
        </label>
        <select
          id="in-trial-subject"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px", background: "#fff" }}
        >
          {subjectOptions.map((s) => (
            <option key={s} value={s}>
              {s === "Science" && ["Class 2", "Class 3", "Class 4", "Class 5"].includes(formData.yearLevel)
                ? "Science / EVS"
                : s}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "14px" }}>
        <label htmlFor="in-trial-slot" style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "4px" }}>
          Preferred IST Time Slot *
        </label>
        <select
          id="in-trial-slot"
          value={formData.slot}
          onChange={(e) => setFormData({ ...formData, slot: e.target.value })}
          style={{ width: "100%", padding: "8px 12px", borderRadius: "6px", border: "1px solid #d1d5db", fontSize: "14px", background: "#fff" }}
        >
          {IN_TIME_SLOTS.map((s) => (
            <option key={s.id} value={s.time}>{s.label}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: "18px" }}>
        <label htmlFor="in-trial-wa" style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", cursor: "pointer", color: "#4b5563" }}>
          <input
            id="in-trial-wa"
            type="checkbox"
            checked={formData.whatsappOptIn}
            onChange={(e) => setFormData({ ...formData, whatsappOptIn: e.target.checked })}
            style={{ width: "16px", height: "16px", cursor: "pointer" }}
          />
          <span>I agree to receive trial booking updates and reminders on WhatsApp (optional).</span>
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{
          width: "100%",
          padding: "12px",
          background: "#d4654a",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          fontSize: "15px",
          fontWeight: 600,
          cursor: submitting ? "not-allowed" : "pointer",
          opacity: submitting ? 0.7 : 1,
        }}
      >
        {submitting ? "Booking Your Trial..." : "Claim Free Trial Class"}
      </button>
    </form>
  );
}
