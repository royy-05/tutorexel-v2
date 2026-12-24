import { after, NextRequest, NextResponse } from "next/server";
import { logSubmission, sanitizeAttributionInput } from "@/lib/submissions-store";
import { sendLeadEmail, sendParentConfirmationEmail } from "@/utils/mailer";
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
    const rl = rateLimit(`form:free-assessment:${ip}`, 5, 5 / 900);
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
      yearLevel,
      board,
      subject,
      whatsappOptIn,
      preferredTime,
      submitType: rawSubmitType,
      source,
      region: rawRegion,
    } = body;

    const region = (typeof rawRegion === "string" && rawRegion ? rawRegion : "au").toLowerCase();
    const isIndia = region === "in";
    const resolvedSubmitType = isIndia
      ? "free-assessment"
      : rawSubmitType === "mock_test"
        ? "mock_test"
        : "free_assessment";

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

    if (
      !isValidLength(yearLevel, 100) ||
      !yearLevel ||
      typeof yearLevel !== "string" ||
      yearLevel.trim() === ""
    ) {
      return NextResponse.json({ error: "Valid class/year level is required (max 100 characters)" }, { status: 400 });
    }

    if (isIndia) {
      if (
        !isValidLength(subject, 100) ||
        !subject ||
        typeof subject !== "string" ||
        subject.trim() === ""
      ) {
        return NextResponse.json({ error: "Valid subject is required (max 100 characters)" }, { status: 400 });
      }
    } else if (!isValidLength(subject, 100)) {
      return NextResponse.json({ error: "Subject exceeds maximum length (100 characters)" }, { status: 400 });
    }

    if (!isValidLength(preferredTime, 100)) {
      return NextResponse.json({ error: "Preferred time exceeds maximum length (100 characters)" }, { status: 400 });
    }

    const cleanSubject = typeof subject === "string" && subject.trim() ? subject.trim() : undefined;

    const attribution = sanitizeAttributionInput(
      body,
      region,
      `https://www.tutorexel.com/${region === "au" ? "" : region}/free-assessment`
    );

    const data: Record<string, string | number | boolean | null | undefined> = {
      region,
      parentName: parentName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      yearLevel: yearLevel.trim(),
      ...(cleanSubject && { subject: cleanSubject }),
      ...(typeof source === "string" && source.trim() && { source: source.trim().slice(0, 100) }),
      ...(board && { board: String(board).trim() }),
      ...(preferredTime && { preferredTime: String(preferredTime).trim() }),
      ...(whatsappOptIn != null && { whatsappOptIn: Boolean(whatsappOptIn) }),
      ...(isIndia && { marketTag: "Market: India" }),
      ...(isIndia && board ? { boardTag: `Board: ${board}` } : {}),
    };

    // 1. Save submission first so it is never lost on email failure
    try {
      await logSubmission(resolvedSubmitType, data, attribution);
    } catch (err) {
      console.error(`[${resolvedSubmitType} ${region.toUpperCase()}] Failed to save submission to store:`, err);
      return NextResponse.json(
        { error: "Failed to book assessment. Please try again later." },
        { status: 500 }
      );
    }

    // 2. Send admin + parent confirmation emails without blocking response
    after(async () => {
      try {
        const emailOk = await sendLeadEmail({
          form: resolvedSubmitType,
          region,
          data: { ...data, ...attribution },
          pageUrl: attribution.page_url,
          replyTo: email.trim(),
        });
        if (!emailOk) {
          console.error(`[${resolvedSubmitType} ${region.toUpperCase()}] Admin lead email returned false`);
        }
      } catch (err) {
        console.error(`[${resolvedSubmitType} ${region.toUpperCase()}] Failed to send lead email:`, err);
      }

      try {
        await sendParentConfirmationEmail({
          type: resolvedSubmitType,
          to: email.trim(),
          parentName: parentName.trim(),
          region,
          yearLevel: yearLevel.trim(),
        });
      } catch (err) {
        console.error(`[${resolvedSubmitType} ${region.toUpperCase()}] Failed to send parent confirmation email:`, err);
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Assessment form error:", error);
    return NextResponse.json({ error: "Failed to book assessment" }, { status: 500 });
  }
}
