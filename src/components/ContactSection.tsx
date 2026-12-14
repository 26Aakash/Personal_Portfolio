"use client";

import * as React from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/BrandIcons";
import { siteConfig } from "@/data/portfolio";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Reveal, SectionHeading } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "unconfigured"; message: string }
  | { type: "error"; message: string };

const initialFormState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactSection() {
  const [form, setForm] = React.useState<FormState>(initialFormState);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<SubmitStatus>({ type: "idle" });
  const [copied, setCopied] = React.useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const nameLen = form.name.trim().length;
    if (nameLen < 2 || nameLen > 120) {
      nextErrors.name = "Please enter your name (2–120 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const trimmedEmail = form.email.trim();
    if (trimmedEmail.length > 254 || !emailRegex.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    const subjectLen = form.subject.trim().length;
    if (subjectLen < 3 || subjectLen > 160) {
      nextErrors.subject = "Please add a subject (3–160 characters).";
    }
    const messageLen = form.message.trim().length;
    if (messageLen < 10 || messageLen > 4000) {
      nextErrors.message = "Please enter a message (10–4000 characters).";
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== "idle" && status.type !== "submitting") {
      setStatus({ type: "idle" });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        errors?: FormErrors;
      };

      if (response.ok && data.ok) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Your message has been delivered. Thank you for reaching out!",
        });
        setForm(initialFormState);
        setErrors({});
        return;
      }

      if (response.status === 503 && data.configured === false) {
        setStatus({
          type: "unconfigured",
          message:
            data.message ||
            "Direct email delivery is not configured yet (missing RESEND_API_KEY). You can still reach me directly via email below.",
        });
        return;
      }

      if (data.errors) {
        setErrors(data.errors);
      }

      setStatus({
        type: "error",
        message:
          data.message ||
          "Unable to send your message right now. Please try emailing directly.",
      });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your message. Please try again or email directly.",
      });
    }
  };

  const mailtoFallbackHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    form.message
      ? `From: ${form.name} (${form.email})\n\n${form.message}`
      : ""
  )}`;

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#0c1220] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Get In Touch"
          title="Let's Build Something Together."
          description="Open to Full Stack Developer roles, software engineering opportunities, and collaborative technical projects."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Contact Information */}
          <Reveal className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/90 bg-[#111827]/85 p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Email
              </p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="mt-2 inline-flex items-center gap-2.5 break-all font-medium text-white transition-colors hover:text-blue-400"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{siteConfig.email}</span>
              </a>
              <div className="mt-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleCopyEmail}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-4 rounded-2xl border border-slate-800/90 bg-[#111827]/85 p-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Location
                </p>
                <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-slate-200">
                  <MapPin className="h-4 w-4 text-blue-400" />
                  <span>{siteConfig.location}</span>
                </p>
              </div>

              <div className="border-t border-slate-800/80 pt-4">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-col gap-2.5">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-lg border border-slate-800 bg-[#0d1424] px-3.5 py-2.5 text-sm text-slate-200 transition-colors hover:border-blue-500/40 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4 text-blue-400" />
                    <span>github.com/26Aakash</span>
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-lg border border-slate-800 bg-[#0d1424] px-3.5 py-2.5 text-sm text-slate-200 transition-colors hover:border-blue-500/40 hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4 text-blue-400" />
                    <span className="truncate">
                      linkedin.com/in/aakash-joshi-8a1a63298
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-800/90 bg-[#111827]/85 p-6 sm:p-8"
            >
              {/* Hidden anti-spam honeypot */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                  />
                  {errors.name && (
                    <p id="error-name" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-200"
                  >
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Subject
                </label>
                <Input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={160}
                  placeholder="Role, project, or collaboration inquiry"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "error-subject" : undefined
                  }
                />
                {errors.subject && (
                  <p id="error-subject" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-200"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  maxLength={4000}
                  placeholder="Tell me a little about what you're looking to build or discuss..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "error-message" : undefined
                  }
                />
                {errors.message && (
                  <p id="error-message" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback */}
              <div aria-live="polite">
                {status.type === "success" && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === "unconfigured" && (
                  <div
                    role="alert"
                    className="mt-5 space-y-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-200"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                      <div>
                        <p className="font-medium text-amber-100">
                          Email Service Configuration Required
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
                          {status.message}
                        </p>
                      </div>
                    </div>
                    <a
                      href={mailtoFallbackHref}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "sm" })
                      )}
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Open Pre-filled Email Instead</span>
                    </a>
                  </div>
                )}

                {status.type === "error" && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-xs text-slate-500">
                  Direct replies go to {siteConfig.email}
                </p>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status.type === "submitting"}
                >
                  {status.type === "submitting" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
