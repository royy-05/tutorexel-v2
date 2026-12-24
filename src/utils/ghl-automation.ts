/**
 * GHL Automation - Server-side only
 * Handles pipeline creation, field updates, and email sending via SMTP / Resend
 * Called from API routes after form submission
 */

import { createTransporter, getSmtpConfig } from '@/utils/mailer';

const GHL_API_KEY = process.env.GHL_API_KEY;
const GHL_LOCATION_ID = process.env.GHL_LOCATION_ID;
const GHL_BASE = 'https://services.leadconnectorhq.com';

const PIPELINE_ID = 'qg4Yygdgr2v6lsJcRGJR';
const STAGES = {
  NEW_LEAD: '1f56d23a-5a3f-4694-bb12-1b9923cd0a1e',
  TRIAL_BOOKED: '87dd746e-e1a6-472f-9724-37b89afa5758',
  TRIAL_DONE: '600fb818-d08e-4cd6-ad96-91603d66a637',
  FOLLOW_UP: 'a92bc44f-38cc-4aa7-a036-48951060dda3',
  ENROLLED: '2e179036-7143-4a0f-9ea4-7c4326704267',
  LOST: '0b7f1c74-13fc-4f1a-8181-eff5f18b2058',
};

const FIELD_IDS = {
  LEAD_SOURCE: 'kH9bn8idjSJmP2TrKeho',
  LEAD_STATUS: 'wRG1wP118rrS0bqH8V3k',
  CHILD_NAME: 'S2oQz7L9l4PSQg0CjuXm',
  STUDENT_YEAR: '02ETwlqaDUrl01MfQv6g',
  INTEREST: 'ZufxsSfq3CyueX7rC2aj',
  PLAN_TYPE: 'cck5TZmncnVxJMNW01FF',
};

function ghlHeaders() {
  return {
    Authorization: `Bearer ${GHL_API_KEY}`,
    Version: '2021-07-28',
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };
}

export async function findContact(email: string): Promise<string | null> {
  try {
    const res = await fetch(
      `${GHL_BASE}/contacts/?query=${encodeURIComponent(email)}&locationId=${GHL_LOCATION_ID}`,
      { headers: ghlHeaders() }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const match = data.contacts?.find(
      (c: { email?: string }) => c.email?.toLowerCase() === email.toLowerCase()
    );
    return match?.id || null;
  } catch {
    return null;
  }
}

export async function addContactTags(
  contactId: string,
  tags: string[]
): Promise<boolean> {
  if (!GHL_API_KEY || !tags || tags.length === 0) return false;
  try {
    const res = await fetch(`${GHL_BASE}/contacts/${contactId}/tags`, {
      method: 'POST',
      headers: ghlHeaders(),
      body: JSON.stringify({ tags }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function updateContactFields(
  contactId: string,
  fields: Array<{ id: string; field_value: string }>
): Promise<boolean> {
  try {
    const res = await fetch(`${GHL_BASE}/contacts/${contactId}`, {
      method: 'PUT',
      headers: ghlHeaders(),
      body: JSON.stringify({ customFields: fields }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function createOpportunity(
  contactId: string,
  name: string,
  stageId: string,
  source: string,
  region?: string
): Promise<string | null> {
  try {
    const isIndia = region === 'in';
    const pipelineId = (isIndia && process.env.GHL_PIPELINE_ID_IN) || PIPELINE_ID;
    const pipelineStageId = (isIndia && process.env.GHL_STAGE_ID_IN) || stageId;

    const res = await fetch(`${GHL_BASE}/opportunities/`, {
      method: 'POST',
      headers: ghlHeaders(),
      body: JSON.stringify({
        pipelineId,
        locationId: GHL_LOCATION_ID,
        name,
        pipelineStageId,
        contactId,
        status: 'open',
        source,
      }),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.opportunity?.id || null;
  } catch {
    return null;
  }
}

/**
 * Send email via SMTP / Resend
 */
export async function sendEmail(
  toEmail: string,
  subject: string,
  htmlBody: string
): Promise<boolean> {
  const config = getSmtpConfig();
  if (!config.user || !config.pass || !config.host) {
    console.error('[Mailer] SMTP credentials not configured');
    return false;
  }

  const transporter = createTransporter();
  if (!transporter) {
    console.error('[Mailer] Failed to create SMTP transporter');
    return false;
  }

  try {
    await transporter.sendMail({
      from: config.user,
      to: toEmail,
      subject,
      html: htmlBody,
    });
    return true;
  } catch (err) {
    console.error('[Mailer] Send error:', err);
    return false;
  }
}

// ─── Email Templates ───

function trialConfirmationEmail(
  parentName: string,
  childYear: string,
  subject: string,
  region?: string,
  board?: string
): string {
  const firstName = parentName.split(' ')[0];
  const isIndia = region === 'in';
  if (!isIndia) {
    return `<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a2e3b"><div style="background:linear-gradient(135deg,#1a2e3b,#2a4a5e);padding:32px;border-radius:12px 12px 0 0;text-align:center"><h1 style="color:#fff;font-size:24px;margin:0">TutorExel</h1><p style="color:rgba(255,255,255,.7);font-size:14px;margin:8px 0 0">Excel in Learning, From Home</p></div><div style="background:#fff;padding:32px;border:1px solid #e4e0d8;border-top:none"><h2 style="color:#1a2e3b;font-size:20px;margin:0 0 16px">Thank You, ${firstName}!</h2><p style="font-size:15px;line-height:1.6;color:#5a6b78">We have received your free trial request for <strong>${subject}</strong> (${childYear}). Our team is already working on matching your child with the perfect tutor.</p><div style="background:#f7f5f0;border-radius:8px;padding:20px;margin:20px 0"><p style="font-size:14px;font-weight:600;color:#1a2e3b;margin:0 0 12px">What happens next:</p><ol style="font-size:14px;color:#5a6b78;line-height:1.8;padding-left:20px;margin:0"><li>We will contact you within <strong>24 hours</strong> to confirm a suitable time</li><li>Your child will attend a <strong>60-minute live session</strong> with their tutor</li><li>You will receive a <strong>detailed assessment report</strong> after the session</li><li>Absolutely <strong>no obligation</strong> to continue</li></ol></div><p style="font-size:15px;line-height:1.6;color:#5a6b78">If you have any questions, reply to this email or WhatsApp us at <strong>+61 469 833 028</strong>.</p><p style="font-size:15px;color:#5a6b78;margin-top:24px">Warm regards,<br><strong>The TutorExel Team</strong></p></div><div style="text-align:center;padding:16px;font-size:12px;color:#8a9aa8"><p>TutorExel | Australian Online Tutoring Excellence</p><p><a href="https://tutorexel.com" style="color:#d4654a;text-decoration:none">tutorexel.com</a></p></div></div>`;
  }
  const whatsappNumber = process.env.NEXT_PUBLIC_IN_PHONE || 'our support team';
  const curriculumDetails = board ? `${childYear}, ${board}` : childYear;

  return `<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a2e3b"><div style="background:linear-gradient(135deg,#1a2e3b,#2a4a5e);padding:32px;border-radius:12px 12px 0 0;text-align:center"><h1 style="color:#fff;font-size:24px;margin:0">TutorExel</h1><p style="color:rgba(255,255,255,.7);font-size:14px;margin:8px 0 0">Excel in Learning, From Home</p></div><div style="background:#fff;padding:32px;border:1px solid #e4e0d8;border-top:none"><h2 style="color:#1a2e3b;font-size:20px;margin:0 0 16px">Thank You, ${firstName}!</h2><p style="font-size:15px;line-height:1.6;color:#5a6b78">We have received your free trial request for <strong>${subject}</strong> (${curriculumDetails}). Our team is already working on matching your child with the right qualified teacher.</p><div style="background:#f7f5f0;border-radius:8px;padding:20px;margin:20px 0"><p style="font-size:14px;font-weight:600;color:#1a2e3b;margin:0 0 12px">What happens next:</p><ol style="font-size:14px;color:#5a6b78;line-height:1.8;padding-left:20px;margin:0"><li>We will contact you with IST support to confirm a suitable time</li><li>Your child will attend a <strong>60-minute live session</strong> with their qualified teacher</li><li>You will receive a <strong>detailed diagnostic assessment report</strong> after the session</li><li>Absolutely <strong>no obligation</strong> to continue</li></ol></div><p style="font-size:15px;line-height:1.6;color:#5a6b78">If you have any questions, reply to this email or message us at <strong>${whatsappNumber}</strong>.</p><p style="font-size:15px;color:#5a6b78;margin-top:24px">Warm regards,<br><strong>The TutorExel Team</strong></p></div><div style="text-align:center;padding:16px;font-size:12px;color:#8a9aa8"><p>TutorExel | Online Tutoring for Classes 2 to 10 in India</p><p><a href="https://tutorexel.com/in" style="color:#d4654a;text-decoration:none">tutorexel.com/in</a></p></div></div>`;
}

function contactConfirmationEmail(parentName: string, region?: string): string {
  const firstName = parentName.split(' ')[0];
  const isIndia = region === 'in';
  if (!isIndia) {
    return `<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a2e3b"><div style="background:linear-gradient(135deg,#1a2e3b,#2a4a5e);padding:32px;border-radius:12px 12px 0 0;text-align:center"><h1 style="color:#fff;font-size:24px;margin:0">TutorExel</h1><p style="color:rgba(255,255,255,.7);font-size:14px;margin:8px 0 0">Excel in Learning, From Home</p></div><div style="background:#fff;padding:32px;border:1px solid #e4e0d8;border-top:none"><h2 style="color:#1a2e3b;font-size:20px;margin:0 0 16px">Thanks for Reaching Out, ${firstName}!</h2><p style="font-size:15px;line-height:1.6;color:#5a6b78">We have received your enquiry and will get back to you during business hours (Monday-Saturday, 9am-8pm AEST).</p><p style="font-size:15px;line-height:1.6;color:#5a6b78">In the meantime, you might find these helpful:</p><div style="margin:20px 0"><a href="https://tutorexel.com/free-trial" style="display:inline-block;background:#d4654a;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;margin-right:8px">Book a Free Trial</a> <a href="https://tutorexel.com/pricing" style="display:inline-block;background:#f7f5f0;color:#1a2e3b;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;border:1px solid #e4e0d8">View Pricing</a></div><p style="font-size:15px;color:#5a6b78;margin-top:24px">Warm regards,<br><strong>The TutorExel Team</strong></p></div><div style="text-align:center;padding:16px;font-size:12px;color:#8a9aa8"><p>TutorExel | Australian Online Tutoring Excellence</p><p><a href="https://tutorexel.com" style="color:#d4654a;text-decoration:none">tutorexel.com</a></p></div></div>`;
  }

  return `<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a2e3b"><div style="background:linear-gradient(135deg,#1a2e3b,#2a4a5e);padding:32px;border-radius:12px 12px 0 0;text-align:center"><h1 style="color:#fff;font-size:24px;margin:0">TutorExel</h1><p style="color:rgba(255,255,255,.7);font-size:14px;margin:8px 0 0">Excel in Learning, From Home</p></div><div style="background:#fff;padding:32px;border:1px solid #e4e0d8;border-top:none"><h2 style="color:#1a2e3b;font-size:20px;margin:0 0 16px">Thanks for Reaching Out, ${firstName}!</h2><p style="font-size:15px;line-height:1.6;color:#5a6b78">We have received your enquiry and will get back to you with IST support.</p><p style="font-size:15px;line-height:1.6;color:#5a6b78">In the meantime, you might find these helpful:</p><div style="margin:20px 0"><a href="https://www.tutorexel.com/in/free-trial" style="display:inline-block;background:#d4654a;color:#fff;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;margin-right:8px">Book a Free Trial</a> <a href="https://www.tutorexel.com/in/pricing" style="display:inline-block;background:#f7f5f0;color:#1a2e3b;padding:12px 24px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;border:1px solid #e4e0d8">View Pricing</a></div><p style="font-size:15px;color:#5a6b78;margin-top:24px">Warm regards,<br><strong>The TutorExel Team</strong></p></div><div style="text-align:center;padding:16px;font-size:12px;color:#8a9aa8"><p>TutorExel | Online Tutoring for Classes 2 to 10 in India</p><p><a href="https://www.tutorexel.com/in" style="color:#d4654a;text-decoration:none">tutorexel.com/in</a></p></div></div>`;
}

function enrollmentWelcomeEmail(
  parentName: string,
  offering: string,
  amount: string,
  region?: string
): string {
  const firstName = parentName.split(' ')[0];
  const isIndia = region === 'in';
  if (!isIndia) {
    return `<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a2e3b"><div style="background:linear-gradient(135deg,#1a2e3b,#2a4a5e);padding:32px;border-radius:12px 12px 0 0;text-align:center"><h1 style="color:#fff;font-size:24px;margin:0">TutorExel</h1><p style="color:rgba(255,255,255,.7);font-size:14px;margin:8px 0 0">Excel in Learning, From Home</p></div><div style="background:#fff;padding:32px;border:1px solid #e4e0d8;border-top:none"><h2 style="color:#1a2e3b;font-size:20px;margin:0 0 16px">Welcome to TutorExel, ${firstName}!</h2><p style="font-size:15px;line-height:1.6;color:#5a6b78">Thank you for enrolling in our <strong>${offering}</strong> programme ($${amount}/month). We are excited to have your family join TutorExel!</p><div style="background:#f7f5f0;border-radius:8px;padding:20px;margin:20px 0"><p style="font-size:14px;font-weight:600;color:#1a2e3b;margin:0 0 12px">Next steps:</p><ol style="font-size:14px;color:#5a6b78;line-height:1.8;padding-left:20px;margin:0"><li>Our team will contact you within <strong>24 hours</strong> to complete payment setup</li><li>We will match your child with their dedicated tutor</li><li>You will receive a <strong>personalised learning plan</strong></li><li>First session will be scheduled at your preferred time</li></ol></div><p style="font-size:15px;line-height:1.6;color:#5a6b78">Questions? Reply to this email or WhatsApp us at <strong>+61 469 833 028</strong>.</p><p style="font-size:15px;color:#5a6b78;margin-top:24px">Warm regards,<br><strong>The TutorExel Team</strong></p></div><div style="text-align:center;padding:16px;font-size:12px;color:#8a9aa8"><p>TutorExel | Australian Online Tutoring Excellence</p><p><a href="https://tutorexel.com" style="color:#d4654a;text-decoration:none">tutorexel.com</a></p></div></div>`;
  }
  const whatsappNumber = process.env.NEXT_PUBLIC_IN_PHONE || 'our support team';

  return `<div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;color:#1a2e3b"><div style="background:linear-gradient(135deg,#1a2e3b,#2a4a5e);padding:32px;border-radius:12px 12px 0 0;text-align:center"><h1 style="color:#fff;font-size:24px;margin:0">TutorExel</h1><p style="color:rgba(255,255,255,.7);font-size:14px;margin:8px 0 0">Excel in Learning, From Home</p></div><div style="background:#fff;padding:32px;border:1px solid #e4e0d8;border-top:none"><h2 style="color:#1a2e3b;font-size:20px;margin:0 0 16px">Welcome to TutorExel, ${firstName}!</h2><p style="font-size:15px;line-height:1.6;color:#5a6b78">Thank you for enrolling in our <strong>${offering}</strong> programme (₹${amount}). We are excited to have your family join TutorExel!</p><div style="background:#f7f5f0;border-radius:8px;padding:20px;margin:20px 0"><p style="font-size:14px;font-weight:600;color:#1a2e3b;margin:0 0 12px">Next steps:</p><ol style="font-size:14px;color:#5a6b78;line-height:1.8;padding-left:20px;margin:0"><li>Our team will contact you with IST support to coordinate class schedules</li><li>We will match your child with their dedicated qualified teacher</li><li>You will receive a <strong>personalised learning plan</strong></li><li>First session will be scheduled at your preferred time in IST</li></ol></div><p style="font-size:15px;line-height:1.6;color:#5a6b78">Questions? Reply to this email or message us at <strong>${whatsappNumber}</strong>.</p><p style="font-size:15px;color:#5a6b78;margin-top:24px">Warm regards,<br><strong>The TutorExel Team</strong></p></div><div style="text-align:center;padding:16px;font-size:12px;color:#8a9aa8"><p>TutorExel | Online Tutoring for Classes 2 to 10 in India</p><p><a href="https://tutorexel.com/in" style="color:#d4654a;text-decoration:none">tutorexel.com/in</a></p></div></div>`;
}

// ─── Main Automation Functions ───

export async function processTrialLead(data: {
  parentName: string;
  email: string;
  yearLevel: string;
  subject: string;
  region?: string;
  board?: string;
  whatsappOptIn?: boolean;
}): Promise<void> {
  if (!GHL_API_KEY) return;
  await new Promise((r) => setTimeout(r, 3000));
  const contactId = await findContact(data.email);
  if (!contactId) return;

  await updateContactFields(contactId, [
    { id: FIELD_IDS.LEAD_SOURCE, field_value: 'free-trial' },
    { id: FIELD_IDS.LEAD_STATUS, field_value: 'new' },
  ]);

  if (data.region === 'in') {
    const tags: string[] = ['Market: India'];
    if (data.board) {
      if (data.board.toUpperCase().includes('CBSE')) {
        tags.push('Board: CBSE');
      } else if (data.board.toUpperCase().includes('ICSE')) {
        tags.push('Board: ICSE');
      } else {
        tags.push(`Board: ${data.board}`);
      }
    }
    if (data.whatsappOptIn) {
      tags.push('WhatsApp: Opted In');
    }
    await addContactTags(contactId, tags);
  }

  await createOpportunity(
    contactId,
    `Free Trial - ${data.parentName}`,
    STAGES.NEW_LEAD,
    'free-trial',
    data.region
  );

  // Send confirmation email via Resend / SMTP
  await sendEmail(
    data.email,
    data.region === 'in' ? 'Your Free Trial Request - TutorExel' : 'Your Free Trial Request — TutorExel',
    trialConfirmationEmail(data.parentName, data.yearLevel, data.subject, data.region, data.board)
  );
}

export async function processContactLead(data: {
  parentName: string;
  email: string;
  region?: string;
  board?: string;
  whatsappOptIn?: boolean;
  skipEmail?: boolean;
}): Promise<void> {
  if (!GHL_API_KEY) return;
  await new Promise((r) => setTimeout(r, 3000));
  const contactId = await findContact(data.email);
  if (!contactId) return;

  await updateContactFields(contactId, [
    { id: FIELD_IDS.LEAD_SOURCE, field_value: 'contact-form' },
    { id: FIELD_IDS.LEAD_STATUS, field_value: 'new' },
  ]);

  if (data.region === 'in') {
    const tags: string[] = ['Market: India'];
    if (data.board) {
      if (data.board.toUpperCase().includes('CBSE')) {
        tags.push('Board: CBSE');
      } else if (data.board.toUpperCase().includes('ICSE')) {
        tags.push('Board: ICSE');
      } else {
        tags.push(`Board: ${data.board}`);
      }
    }
    if (data.whatsappOptIn) {
      tags.push('WhatsApp: Opted In');
    }
    await addContactTags(contactId, tags);
  }

  await createOpportunity(
    contactId,
    `Inquiry - ${data.parentName}`,
    STAGES.NEW_LEAD,
    'contact-form',
    data.region
  );

  if (!data.skipEmail) {
    // Send confirmation email via Resend / SMTP
    await sendEmail(
      data.email,
      data.region === 'in' ? 'We Received Your Inquiry - TutorExel' : 'We Received Your Inquiry — TutorExel',
      contactConfirmationEmail(data.parentName, data.region)
    );
  }
}

export async function processEnrollment(data: {
  parentName: string;
  email: string;
  offering: string;
  amount: string;
  region?: string;
  board?: string;
  whatsappOptIn?: boolean;
}): Promise<void> {
  if (!GHL_API_KEY) return;
  await new Promise((r) => setTimeout(r, 3000));
  const contactId = await findContact(data.email);
  if (!contactId) return;

  await updateContactFields(contactId, [
    { id: FIELD_IDS.LEAD_SOURCE, field_value: 'enrollment' },
    { id: FIELD_IDS.LEAD_STATUS, field_value: 'enrolled' },
  ]);

  if (data.region === 'in') {
    const tags: string[] = ['Market: India'];
    if (data.board) {
      if (data.board.toUpperCase().includes('CBSE')) {
        tags.push('Board: CBSE');
      } else if (data.board.toUpperCase().includes('ICSE')) {
        tags.push('Board: ICSE');
      } else {
        tags.push(`Board: ${data.board}`);
      }
    }
    if (data.whatsappOptIn) {
      tags.push('WhatsApp: Opted In');
    }
    await addContactTags(contactId, tags);
  }

  await createOpportunity(
    contactId,
    `Enrollment - ${data.parentName}`,
    STAGES.ENROLLED,
    'enrollment',
    data.region
  );

  // Send welcome email via Resend / SMTP
  await sendEmail(
    data.email,
    'Welcome to TutorExel!',
    enrollmentWelcomeEmail(data.parentName, data.offering, data.amount, data.region)
  );
}
