import { after, NextRequest, NextResponse } from "next/server";
import { logSubmission, sanitizeAttributionInput } from "@/lib/submissions-store";
import { sendLeadEmail, sendParentConfirmationEmail } from "@/utils/mailer";
import { sendContactWebhook } from "@/utils/webhook";
import { processContactLead } from "@/utils/ghl-automation";
import { rateLimit, clientIp } from "@/lib/rate-limit";
import {
  isHoneypotTriggered,
  isValidEmail,
  isValidLength,
  isValidPhone,
  isValidPhoneForRegion,
} from "@/lib/form-validation";

export async function POST(request: NextRequest) {
  try {
    const ip = clientIp(request.headers);
    const rl = rateLimit(`form:contact:${ip}`, 5, 5 / 900);
    if (!rl.ok) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(Math.ceil(rl.retryAfterMs / 1000)) },
        }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
    }

    // Silent rejection for honeypot
    if (isHoneypotTriggered(body.website)) {
      return NextResponse.json({ success: true });
    }

    const {
      parentName,
      email,
      phone,
      childName,
      yearLevel,
      board,
      whatsappOptIn,
      interests,
      hearAbout,
      message,
      region: rawRegion,
    } = body;

    const region = (typeof rawRegion === "string" && rawRegion ? rawRegion : "au").toLowerCase();
    const isIndia = region === "in";

    // Server-side validation
    if (
      !isValidLength(parentName, 100) ||
      !parentName ||
      typeof parentName !== "string" ||
      parentName.trim() === ""
    ) {
      return NextResponse.json({ error: "Valid parent name is required (max 100 characters)" }, { status: 400 });
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "A valid email address is required" }, { status: 400 });
    }

    if (!isValidPhoneForRegion(phone, region)) {
      return NextResponse.json({ error: isIndia ? "A valid 10-digit Indian mobile number is required (+91)" : "A valid phone number is required (7 to 20 digits or symbols)" }, { status: 400 });
    }

    if (!isIndia) {
      if (!message || typeof message !== "string" || message.trim() === "") {
        return NextResponse.json({ error: "A message is required" }, { status: 400 });
      }
      if (!isValidLength(message, 2000)) {
        return NextResponse.json({ error: "Message exceeds maximum length (2000 characters)" }, { status: 400 });
      }
    } else {
      if (!isValidLength(childName, 100)) {
        return NextResponse.json({ error: "Child name exceeds maximum length (100 characters)" }, { status: 400 });
      }

      if (!isValidLength(yearLevel, 100)) {
        return NextResponse.json({ error: "Year/class level exceeds maximum length (100 characters)" }, { status: 400 });
      }

      if (!isValidLength(hearAbout, 200)) {
        return NextResponse.json({ error: "Referral source exceeds maximum length (200 characters)" }, { status: 400 });
      }

      if (!isValidLength(message, 2000)) {
        return NextResponse.json({ error: "Message exceeds maximum length (2000 characters)" }, { status: 400 });
      }
    }

    const data: Record<string, string | number | boolean | null | undefined> = isIndia
      ? {
          region,
          parentName: parentName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          ...(childName && { childName: String(childName).trim() }),
          ...(yearLevel && { yearLevel: String(yearLevel).trim() }),
          ...(board && { board: String(board).trim() }),
          ...(whatsappOptIn != null && { whatsappOptIn: Boolean(whatsappOptIn) }),
          marketTag: "Market: India",
          ...(board ? { boardTag: `Board: ${board}` } : {}),
          ...(interests && {
            interests: Array.isArray(interests) ? interests.join(", ") : String(interests),
          }),
          ...(hearAbout && { hearAbout: String(hearAbout).trim() }),
          ...(message && { message: String(message).trim() }),
        }
      : {
          region,
          parentName: parentName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: String(message).trim(),
        };

    const attribution = sanitizeAttributionInput(
      body,
      region,
      `https://www.tutorexel.com/${region === "au" ? "" : region}/contact`
    );

    // 1. Save submission first so it is never lost on email failure
    try {
      await logSubmission("contact", data, attribution);
    } catch (err) {
      console.error(`[contact ${region.toUpperCase()}] Failed to save submission to store:`, err);
      return NextResponse.json(
        { error: "Failed to process enquiry. Please try again later." },
        { status: 500 }
      );
    }

    // 2. Run GHL + webhook + emails without blocking the response
    after(async () => {
      try {
        await processContactLead({
          parentName: parentName.trim(),
          email: email.trim(),
          region,
          skipEmail: true,
          ...(isIndia && board ? { board: String(board).trim() } : {}),
          ...(isIndia && whatsappOptIn != null ? { whatsappOptIn: Boolean(whatsappOptIn) } : {}),
        });
      } catch (err) {
        console.error("[contact] GHL error:", err);
      }

      try {
        const emailOk = await sendLeadEmail({
          form: "contact",
          region,
          data: { ...data, ...attribution },
          pageUrl: attribution.page_url,
          replyTo: email.trim(),
        });
        if (!emailOk) {
          console.error(`[contact ${region.toUpperCase()}] Admin lead email returned false`);
        }
      } catch (err) {
        console.error(`[contact ${region.toUpperCase()}] Failed to send lead email:`, err);
      }

      try {
        await sendParentConfirmationEmail({
          type: "contact",
          to: email.trim(),
          parentName: parentName.trim(),
          region,
        });
      } catch (err) {
        console.error(`[contact ${region.toUpperCase()}] Failed to send parent confirmation email:`, err);
      }

      try {
        await sendContactWebhook({ ...data, ...attribution });
      } catch (err) {
        console.error(`[contact ${region.toUpperCase()}] Failed to call webhook:`, err);
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send enquiry" }, { status: 500 });
  }
}
