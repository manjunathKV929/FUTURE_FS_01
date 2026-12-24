import assert from "node:assert/strict";
import test from "node:test";
import { processContactSubmission } from "../src/lib/contact-service.ts";
import { resetRateLimitStore } from "../src/lib/rate-limit.ts";

const VALID_ENV = {
  resendApiKey: "re_test_key_placeholder",
  toEmail: "owner@example.com",
  fromEmail: "Portfolio <onboarding@resend.dev>",
};

test.beforeEach(() => {
  resetRateLimitStore();
});

test("rejects unsupported content type with 415", async () => {
  const res = await processContactSubmission({
    contentType: "text/plain",
    rawBody: "hello",
    clientKey: "127.0.0.1",
    env: VALID_ENV,
  });

  assert.equal(res.status, 415);
  assert.equal(res.body.success, false);
});

test("rejects oversized body with 413", async () => {
  const res = await processContactSubmission({
    contentType: "application/json",
    rawBody: "a".repeat(20_000),
    clientKey: "127.0.0.1",
    env: VALID_ENV,
  });

  assert.equal(res.status, 413);
  assert.equal(res.body.success, false);
});

test("rejects malformed JSON with 400", async () => {
  const res = await processContactSubmission({
    contentType: "application/json",
    rawBody: "{bad json",
    clientKey: "127.0.0.1",
    env: VALID_ENV,
  });

  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
});

test("accepts honeypot quietly without calling email provider", async () => {
  let called = false;
  const res = await processContactSubmission(
    {
      contentType: "application/json",
      rawBody: JSON.stringify({
        name: "Bot",
        email: "bot@example.com",
        message: "Automated promotional message content.",
        website: "https://spam.example",
      }),
      clientKey: "127.0.0.1",
      env: VALID_ENV,
    },
    {
      sendEmail: async () => {
        called = true;
        return { ok: true };
      },
    }
  );

  assert.equal(res.status, 202);
  assert.equal(res.body.success, true);
  assert.equal(called, false);
});

test("enforces rate limiting and returns 429 with Retry-After", async () => {
  const payload = JSON.stringify({
    name: "Tester",
    email: "tester@example.com",
    message: "Checking rate limit enforcement across requests.",
  });

  for (let i = 0; i < 5; i += 1) {
    const okRes = await processContactSubmission(
      {
        contentType: "application/json",
        rawBody: payload,
        clientKey: "203.0.113.10",
        env: VALID_ENV,
      },
      {
        now: 1_000_000,
        sendEmail: async () => ({ ok: true }),
      }
    );
    assert.equal(okRes.status, 200);
  }

  const limitedRes = await processContactSubmission(
    {
      contentType: "application/json",
      rawBody: payload,
      clientKey: "203.0.113.10",
      env: VALID_ENV,
    },
    {
      now: 1_000_500,
      sendEmail: async () => ({ ok: true }),
    }
  );

  assert.equal(limitedRes.status, 429);
  assert.equal(limitedRes.body.success, false);
  assert.ok(limitedRes.headers?.["Retry-After"]);
});

test("returns generic 503 when email provider fails without leaking internals", async () => {
  const res = await processContactSubmission(
    {
      contentType: "application/json",
      rawBody: JSON.stringify({
        name: "Recruiter",
        email: "recruiter@example.com",
        message: "We want to schedule a technical interview.",
      }),
      clientKey: "127.0.0.2",
      env: VALID_ENV,
    },
    {
      sendEmail: async () => ({
        ok: false,
        errorMessage: "Internal Resend token re_secret_123 invalid",
      }),
    }
  );

  assert.equal(res.status, 503);
  assert.equal(res.body.success, false);
  assert.equal(res.body.message.includes("re_secret_123"), false);
});

test("dispatches sanitized email payload on valid submission", async () => {
  let capturedSubject = "";
  let capturedReplyTo = "";

  const res = await processContactSubmission(
    {
      contentType: "application/json",
      rawBody: JSON.stringify({
        name: "Hiring Manager",
        email: "hiring@example.com",
        message: "Interested in discussing a Full Stack internship.",
      }),
      clientKey: "127.0.0.3",
      env: VALID_ENV,
    },
    {
      sendEmail: async (params) => {
        capturedSubject = params.subject;
        capturedReplyTo = params.replyTo;
        return { ok: true };
      },
    }
  );

  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.equal(capturedSubject, "Portfolio inquiry from Hiring Manager");
  assert.equal(capturedReplyTo, "hiring@example.com");
});
