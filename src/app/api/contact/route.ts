import { NextResponse } from "next/server";
import { processContactSubmission } from "@/lib/contact-service";
import { getClientIdentifier } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const clientKey = getClientIdentifier(request.headers);

  const result = await processContactSubmission({
    contentType: request.headers.get("content-type"),
    rawBody,
    clientKey,
    env: {
      resendApiKey: process.env.RESEND_API_KEY,
      toEmail: process.env.CONTACT_TO_EMAIL,
      fromEmail: process.env.CONTACT_FROM_EMAIL,
    },
  });

  return NextResponse.json(result.body, {
    status: result.status,
    headers: {
      "Cache-Control": "no-store",
      ...(result.headers ?? {}),
    },
  });
}
