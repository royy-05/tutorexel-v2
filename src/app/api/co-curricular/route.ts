import { NextRequest, NextResponse } from "next/server";
import { logSubmission } from "@/lib/submissions-store";
import { sendLeadEmail } from "@/utils/mailer";
import {
  checkFormRateLimit,
  checkOriginOrReferer,
  checkPhoneDigits,
  detectFormSpam,
  getClientIp,
  verifyTurnstileToken,
} from "@/lib/spam-check";
import { verifyFormToken } from "@/lib/form-token";
import {
  isHoneypotTriggered,
  isValidEmail,
  isValidLength,
  isValidPhone,
} from "@/lib/form-validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
    }

    const {
      instrument,
      parentName,
      email,
      phone,
      studentName,
      yearLevel,
      preferredTime,
      additionalNotes,
      region: rawRegion,
    } = body;

    const region = (typeof rawRegion === "string" && rawRegion ? rawRegion : "au").toLowerCase();
    const isIndia = region === "in";

    const ip = getClientIp(request.headers);
    const rl = await checkFormRateLimit(
      ip,
      "co-curricular",
      isIndia ? { hourlyLimit: 10 } : undefined
    );
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(rl.retryAfterSeconds) },
        }
      );
    }

    if (!isIndia) {
      const originCheck = checkOriginOrReferer(request.headers);
      if (!originCheck.ok) {
        return NextResponse.json({ error: originCheck.error }, { status: 400 });
      }

      const tokenCheck = verifyFormToken(body.t, body.s);
      if (!tokenCheck.ok) {
        return NextResponse.json({ error: tokenCheck.error }, { status: 400 });
      }

      const turnstileCheck = await verifyTurnstileToken(body["cf-turnstile-response"], ip);
      if (!turnstileCheck.ok) {
        return NextResponse.json({ error: turnstileCheck.error }, { status: 400 });
      }
    }

    // Silent rejection for honeypot
    if (isHoneypotTriggered(body.website)) {
      return NextResponse.json(isIndia ? { success: true } : { ok: true, success: true, spam: true });
    }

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

    if (!isIndia) {
      const phoneDigits = checkPhoneDigits(phone);
      if (!phoneDigits.ok) {
        return NextResponse.json({ error: phoneDigits.error }, { status: 400 });
      }
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json({ error: isIndia ? "A valid phone number is required (7 to 20 digits or symbols)" : "Please enter a valid phone number (7 to 15 digits)." }, { status: 400 });
    }

    if (
      !isValidLength(studentName, 100) ||
      !studentName ||
      typeof studentName !== "string" ||
      studentName.trim() === ""
    ) {
      return NextResponse.json({ error: "Valid student name is required (max 100 characters)" }, { status: 400 });
    }

    if (
      !isValidLength(yearLevel, 100) ||
      !yearLevel ||
      typeof yearLevel !== "string" ||
      yearLevel.trim() === ""
    ) {
      return NextResponse.json({ error: "Valid year level is required (max 100 characters)" }, { status: 400 });
    }

    if (!isValidLength(instrument, 100)) {
      return NextResponse.json({ error: "Instrument exceeds maximum length (100 characters)" }, { status: 400 });
    }

    if (!isValidLength(preferredTime, 100)) {
      return NextResponse.json({ error: "Preferred time exceeds maximum length (100 characters)" }, { status: 400 });
    }

    if (!isValidLength(additionalNotes, 2000)) {
      return NextResponse.json({ error: "Additional notes exceed maximum length (2000 characters)" }, { status: 400 });
    }

    const data: Record<string, string | number | boolean | null | undefined> = {
      region,
      parentName: parentName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      studentName: studentName.trim(),
      yearLevel: yearLevel.trim(),
      ...(instrument && { instrument: String(instrument).trim() }),
      ...(preferredTime && { preferredTime: String(preferredTime).trim() }),
      ...(additionalNotes && { additionalNotes: String(additionalNotes).trim() }),
    };

    const isSpam = detectFormSpam({
      names: [parentName, studentName],
      messages: [additionalNotes],
    });

    if (isSpam) {
      try {
        await logSubmission("co-curricular", data, undefined, { isSpam: true });
      } catch (err) {
        console.error(`[co-curricular ${region.toUpperCase()}] Failed to save spam submission:`, err);
        return NextResponse.json(
          { error: "Failed to submit enquiry. Please try again later." },
          { status: 500 }
        );
      }
      return NextResponse.json({ ok: true, success: true, spam: true });
    }

    // 1. Send email in isolated try/catch
    let emailOk = false;
    try {
      emailOk = await sendLeadEmail({
        form: "co-curricular",
        region,
        data,
        pageUrl: `https://www.tutorexel.com/${region === "au" ? "" : region}/co-curricular`,
        replyTo: email.trim(),
      });
    } catch (err) {
      console.error(`[co-curricular ${region.toUpperCase()}] Failed to send lead email:`, err);
      emailOk = false;
    }

    // 2. Save to store in isolated try/catch
    let storedOk = false;
    try {
      const storePayload = {
        ...data,
        ...(!emailOk && { emailFailed: true }),
      };
      await logSubmission("co-curricular", storePayload);
      storedOk = true;
    } catch (err) {
      console.error(`[co-curricular ${region.toUpperCase()}] Failed to save submission to store:`, err);
      storedOk = false;
    }

    // Return success only if stored OR email sent
    if (!storedOk && !emailOk) {
      return NextResponse.json(
        { error: "Failed to submit enquiry. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Co-curricular enquiry error:", error);
    return NextResponse.json({ error: "Failed to submit enquiry" }, { status: 500 });
  }
}
