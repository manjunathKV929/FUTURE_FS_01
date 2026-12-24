"use client";

import { useRef, useState, type FormEvent } from "react";
import { Loader2, Mail, Send } from "lucide-react";
import {
  CONTACT_LIMITS,
  contactSchema,
  extractFieldErrors,
  type ContactFieldErrors,
} from "@/lib/validation";

interface ContactFormProps {
  fallbackEmail?: string;
}

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export function ContactForm({ fallbackEmail }: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: "idle" });

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function focusFirstInvalidField(errors: ContactFieldErrors) {
    if (errors.name) {
      nameRef.current?.focus();
    } else if (errors.email) {
      emailRef.current?.focus();
    } else if (errors.message) {
      messageRef.current?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});

    const parsed = contactSchema.safeParse({
      name,
      email,
      message,
      website,
    });

    if (!parsed.success) {
      const errors = extractFieldErrors(parsed.error);
      setFieldErrors(errors);
      setSubmission({
        status: "error",
        message: "Please review the highlighted fields and try again.",
      });
      focusFirstInvalidField(errors);
      return;
    }

    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json().catch(() => null)) as
        | {
            success?: boolean;
            message?: string;
            errors?: ContactFieldErrors;
          }
        | null;

      if (!response.ok || !data?.success) {
        if (data?.errors) {
          setFieldErrors(data.errors);
          focusFirstInvalidField(data.errors);
        }
        setSubmission({
          status: "error",
          message:
            data?.message ??
            "The message could not be sent right now. Please try an alternative contact method.",
        });
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
      setSubmission({
        status: "success",
        message: data.message ?? "Your message was sent successfully.",
      });
    } catch {
      setSubmission({
        status: "error",
        message:
          "Network error while sending your message. Please check your connection or use an alternative contact method.",
      });
    }
  }

  const isSubmitting = submission.status === "submitting";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-lg border border-[#e4e2dc] bg-white p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-[#14171a]"
          >
            Name <span className="text-[#5f6b7a]">(required)</span>
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.nameMax}
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (fieldErrors.name) {
                setFieldErrors((prev) => ({ ...prev, name: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            className="mt-1.5 block w-full rounded-md border border-[#c8c4ba] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#14171a] placeholder:text-[#5f6b7a] focus:border-[#163a5f] focus:bg-white"
            placeholder="Your full name"
          />
          {fieldErrors.name ? (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#991b1b]"
            >
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-[#14171a]"
          >
            Email <span className="text-[#5f6b7a]">(required)</span>
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.emailMax}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (fieldErrors.email) {
                setFieldErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
            className="mt-1.5 block w-full rounded-md border border-[#c8c4ba] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#14171a] placeholder:text-[#5f6b7a] focus:border-[#163a5f] focus:bg-white"
            placeholder="you@example.com"
          />
          {fieldErrors.email ? (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#991b1b]"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm font-medium text-[#14171a]"
          >
            Message <span className="text-[#5f6b7a]">(required)</span>
          </label>
          <textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={5}
            required
            minLength={CONTACT_LIMITS.messageMin}
            maxLength={CONTACT_LIMITS.messageMax}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (fieldErrors.message) {
                setFieldErrors((prev) => ({ ...prev, message: undefined }));
              }
            }}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message
                ? "contact-message-error"
                : "contact-message-hint"
            }
            className="mt-1.5 block w-full rounded-md border border-[#c8c4ba] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#14171a] placeholder:text-[#5f6b7a] focus:border-[#163a5f] focus:bg-white"
            placeholder="Share details about the role, internship, or project you have in mind."
          />
          <p id="contact-message-hint" className="mt-1.5 text-xs text-[#5f6b7a]">
            Minimum {CONTACT_LIMITS.messageMin} characters ({message.trim().length}/
            {CONTACT_LIMITS.messageMax}).
          </p>
          {fieldErrors.message ? (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#991b1b]"
            >
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        {/* Honeypot field hidden from human visitors */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#163a5f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f2944] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Send Message
            </>
          )}
        </button>

        {fallbackEmail ? (
          <a
            href={`mailto:${fallbackEmail}`}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#163a5f] underline underline-offset-4 hover:text-[#0f2944]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email directly
          </a>
        ) : null}
      </div>

      <div
        role="status"
        aria-live="polite"
        className="mt-5"
      >
        {submission.status === "success" ? (
          <div className="rounded-md border border-[#bbf7d0] bg-[#f0fdf4] px-4 py-3 text-sm text-[#166534]">
            {submission.message}
          </div>
        ) : null}

        {submission.status === "error" ? (
          <div className="rounded-md border border-[#fecaca] bg-[#fef2f2] px-4 py-3 text-sm text-[#991b1b]">
            <p>{submission.message}</p>
            {fallbackEmail ? (
              <p className="mt-1">
                Alternative contact:{" "}
                <a
                  href={`mailto:${fallbackEmail}`}
                  className="font-semibold underline underline-offset-4"
                >
                  {fallbackEmail}
                </a>
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <p className="mt-5 text-xs leading-relaxed text-[#5f6b7a]">
        Privacy note: Your name, email address, and message are transmitted solely
        to respond to your inquiry and are not stored in a public database.
      </p>
    </form>
  );
}
