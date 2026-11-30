import { NextRequest, NextResponse } from "next/server";
import { logSubmission } from "@/lib/submissions-store";
import { sendLeadEmail } from "@/utils/mailer";
import { processTrialLead } from "@/utils/ghl-automation";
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
    const rl = rateLimit(`form:free-trial:${ip}`, 5, 5 / 900);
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
      preferredTime,
      whatsappOptIn,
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

    if (
      !isValidLength(yearLevel, 100) ||
      !yearLevel ||
      typeof yearLevel !== "string" ||
      yearLevel.trim() === ""
    ) {
      return NextResponse.json({ error: "Valid class/year level is required (max 100 characters)" }, { status: 400 });
    }

    if (
      !isValidLength(subject, 100) ||
      !subject ||
      typeof subject !== "string" ||
      subject.trim() === ""
    ) {
      return NextResponse.json({ error: "Valid subject is required (max 100 characters)" }, { status: 400 });
    }

    const data: Record<string, string | number | boolean | null | undefined> = {
      region,
      parentName: parentName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      yearLevel: yearLevel.trim(),
      subject: subject.trim(),
      ...(board && { board: String(board).trim() }),
      ...(preferredTime && { preferredTime: String(preferredTime).trim() }),
      ...(whatsappOptIn != null && { whatsappOptIn: Boolean(whatsappOptIn) }),
      ...(isIndia && { marketTag: "Market: India" }),
      ...(isIndia && board ? { boardTag: `Board: ${board}` } : {}),
    };

    // Run GHL processing in background
    processTrialLead({
      parentName: parentName.trim(),
      email: email.trim(),
      yearLevel: yearLevel.trim(),
      subject: subject.trim(),
      region,
      board: board ? String(board).trim() : undefined,
      whatsappOptIn: Boolean(whatsappOptIn),
    }).catch((err) => console.error("[free-trial] GHL error:", err));

    // 1. Send email in isolated try/catch
    let emailOk = false;
    try {
      emailOk = await sendLeadEmail({
        form: "free-trial",
        region,
        data,
        pageUrl: `https://www.tutorexel.com/${region === "au" ? "" : region}/free-trial`,
        replyTo: email.trim(),
      });
    } catch (err) {
      console.error(`[free-trial ${region.toUpperCase()}] Failed to send lead email:`, err);
      emailOk = false;
    }

    // 2. Save to store in isolated try/catch
    let storedOk = false;
    try {
      const storePayload = {
        ...data,
        ...(!emailOk && { emailFailed: true }),
      };
      await logSubmission("free-trial", storePayload);
      storedOk = true;
    } catch (err) {
      console.error(`[free-trial ${region.toUpperCase()}] Failed to save submission to store:`, err);
      storedOk = false;
    }

    // Return success only if stored OR email sent
    if (!storedOk && !emailOk) {
      return NextResponse.json(
        { error: "Failed to book trial. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Free trial form error:", error);
    return NextResponse.json({ error: "Failed to book trial" }, { status: 500 });
  }
}
