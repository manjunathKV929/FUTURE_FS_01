import { Resend } from "resend";
import { checkRateLimit, type RateLimitConfig } from "./rate-limit.ts";
import {
  contactSchema,
  extractFieldErrors,
  stripControlChars,
  type ContactFieldErrors,
} from "./validation.ts";

export const MAX_CONTACT_BODY_BYTES = 16_384; // 16 KB

export interface ContactServiceDeps {
  sendEmail: (params: {
    from: string;
    to: string;
    replyTo: string;
    subject: string;
    text: string;
  }) => Promise<{ ok: boolean; errorMessage?: string }>;
  rateLimitConfig?: RateLimitConfig;
  now?: number;
}

export interface ContactRequestInput {
  contentType: string | null;
  rawBody: string;
  clientKey: string;
  env: {
    resendApiKey?: string;
    toEmail?: string;
    fromEmail?: string;
  };
}

export interface ContactResponse {
  status: number;
  headers?: Record<string, string>;
  body: {
    success: boolean;
    message: string;
    errors?: ContactFieldErrors;
  };
}

export async function processContactSubmission(
  input: ContactRequestInput,
  deps?: Partial<ContactServiceDeps>
): Promise<ContactResponse> {
  if (!input.contentType || !input.contentType.toLowerCase().includes("application/json")) {
    return {
      status: 415,
      body: {
        success: false,
        message: "Unsupported content type. Please submit JSON.",
      },
    };
  }

  if (Buffer.byteLength(input.rawBody, "utf8") > MAX_CONTACT_BODY_BYTES) {
    return {
      status: 413,
      body: {
        success: false,
        message: "Request payload is too large.",
      },
    };
  }

  let jsonPayload: unknown;
  try {
    jsonPayload = JSON.parse(input.rawBody);
  } catch {
    return {
      status: 400,
      body: {
        success: false,
        message: "Malformed JSON request.",
      },
    };
  }

  const parsed = contactSchema.safeParse(jsonPayload);
  if (!parsed.success) {
    return {
      status: 400,
      body: {
        success: false,
        message: "Please check the submitted fields.",
        errors: extractFieldErrors(parsed.error),
      },
    };
  }

  // Silently accept honeypot triggers without dispatching email.
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return {
      status: 202,
      body: {
        success: true,
        message: "Your message was submitted successfully.",
      },
    };
  }

  const rateLimit = checkRateLimit(
    input.clientKey,
    deps?.now,
    deps?.rateLimitConfig
  );
  if (!rateLimit.allowed) {
    return {
      status: 429,
      headers: {
        "Retry-After": String(rateLimit.retryAfterSeconds),
      },
      body: {
        success: false,
        message: "Please wait before submitting another message.",
      },
    };
  }

  const apiKey = input.env.resendApiKey?.trim();
  const toEmail = input.env.toEmail?.trim();
  const fromEmail =
    input.env.fromEmail?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return {
      status: 503,
      body: {
        success: false,
        message:
          "The message could not be sent. Please try another contact method.",
      },
    };
  }

  const safeName = stripControlChars(parsed.data.name);
  const safeEmail = stripControlChars(parsed.data.email);
  const safeMessage = parsed.data.message.trim();

  const sendEmail =
    deps?.sendEmail ??
    (async (params) => {
      const resend = new Resend(apiKey);
      const { error } = await resend.emails.send({
        from: params.from,
        to: [params.to],
        replyTo: params.replyTo,
        subject: params.subject,
        text: params.text,
      });
      if (error) {
        return { ok: false, errorMessage: error.message };
      }
      return { ok: true };
    });

  try {
    const result = await sendEmail({
      from: fromEmail,
      to: toEmail,
      replyTo: safeEmail,
      subject: `Portfolio inquiry from ${safeName}`,
      text: [
        "New portfolio contact submission",
        "--------------------------------",
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        "",
        "Message:",
        safeMessage,
      ].join("\n"),
    });

    if (!result.ok) {
      console.error("Contact email delivery failed:", result.errorMessage ?? "provider error");
      return {
        status: 503,
        body: {
          success: false,
          message:
            "The message could not be sent. Please try another contact method.",
        },
      };
    }

    return {
      status: 200,
      body: {
        success: true,
        message: "Your message was submitted successfully.",
      },
    };
  } catch {
    console.error("Unexpected contact delivery error.");
    return {
      status: 503,
      body: {
        success: false,
        message:
          "The message could not be sent. Please try another contact method.",
      },
    };
  }
}
