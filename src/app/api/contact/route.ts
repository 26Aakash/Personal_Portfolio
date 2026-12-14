import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/data/portfolio";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 160,
  messageMin: 10,
  messageMax: 4000,
} as const;

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  // Honeypot check for automated spam bots
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, message: "Unable to process request." },
      { status: 400 }
    );
  }

  const name =
    typeof body.name === "string" ? sanitizeHeaderValue(body.name) : "";
  const email =
    typeof body.email === "string" ? sanitizeHeaderValue(body.email) : "";
  const subject =
    typeof body.subject === "string" ? sanitizeHeaderValue(body.subject) : "";
  const message =
    typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};
  if (name.length < LIMITS.nameMin || name.length > LIMITS.nameMax) {
    errors.name = `Please enter a name between ${LIMITS.nameMin} and ${LIMITS.nameMax} characters.`;
  }
  if (email.length > LIMITS.emailMax || !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length < LIMITS.subjectMin || subject.length > LIMITS.subjectMax) {
    errors.subject = `Please enter a subject between ${LIMITS.subjectMin} and ${LIMITS.subjectMax} characters.`;
  }
  if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) {
    errors.message = `Please enter a message between ${LIMITS.messageMin} and ${LIMITS.messageMax} characters.`;
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", errors },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Email delivery requires RESEND_API_KEY configuration in .env.local (or Vercel environment variables). No fake submission was recorded.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);
  const toEmail = process.env.CONTACT_TO_EMAIL || siteConfig.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Inter, Arial, sans-serif; line-height: 1.6; color: #0f172a;">
          <h2 style="margin-bottom: 12px;">New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message:
            error.message ||
            "Email provider rejected the request. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Message sent successfully. I will get back to you soon!",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Failed to deliver message via Resend. Please try again later.",
      },
      { status: 500 }
    );
  }
}
