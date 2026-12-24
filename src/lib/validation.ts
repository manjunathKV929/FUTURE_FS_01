import { z } from "zod";

export const CONTACT_LIMITS = {
  nameMin: 1,
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  messageMax: 5000,
} as const;

export const contactSchema = z
  .object({
    name: z
      .string({ error: "Please enter your name." })
      .trim()
      .min(CONTACT_LIMITS.nameMin, "Please enter your name.")
      .max(
        CONTACT_LIMITS.nameMax,
        `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`
      ),
    email: z
      .string({ error: "Please enter your email address." })
      .trim()
      .max(
        CONTACT_LIMITS.emailMax,
        `Email must be ${CONTACT_LIMITS.emailMax} characters or fewer.`
      )
      .email("Please enter a valid email address."),
    message: z
      .string({ error: "Please enter a message." })
      .trim()
      .min(
        CONTACT_LIMITS.messageMin,
        `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`
      )
      .max(
        CONTACT_LIMITS.messageMax,
        `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`
      ),
    // Optional honeypot field — bots often auto-fill hidden website inputs.
    website: z.string().max(200).optional(),
  })
  .strict();

export type ContactPayload = z.infer<typeof contactSchema>;

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Maps Zod validation issues into single-message per-field errors.
 */
export function extractFieldErrors(error: z.ZodError): ContactFieldErrors {
  const fieldErrors: ContactFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0];
    if (
      (field === "name" || field === "email" || field === "message") &&
      !fieldErrors[field]
    ) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}

/**
 * Strips CR/LF control characters to protect email headers against injection.
 */
export function stripControlChars(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}
