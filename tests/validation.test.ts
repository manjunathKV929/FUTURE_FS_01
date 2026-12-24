import assert from "node:assert/strict";
import test from "node:test";
import {
  contactSchema,
  extractFieldErrors,
  stripControlChars,
} from "../src/lib/validation.ts";

test("contactSchema accepts valid trimmed payload", () => {
  const result = contactSchema.safeParse({
    name: "  Alex Recruiter  ",
    email: " alex@example.com ",
    message: "Hello Manjunath, we would like to discuss an internship role.",
  });

  assert.equal(result.success, true);
  if (result.success) {
    assert.equal(result.data.name, "Alex Recruiter");
    assert.equal(result.data.email, "alex@example.com");
  }
});

test("contactSchema rejects empty fields, invalid email, and short message", () => {
  const result = contactSchema.safeParse({
    name: "   ",
    email: "not-an-email",
    message: "Hi",
  });

  assert.equal(result.success, false);
  if (!result.success) {
    const errors = extractFieldErrors(result.error);
    assert.ok(errors.name);
    assert.ok(errors.email);
    assert.ok(errors.message);
  }
});

test("contactSchema rejects unexpected fields", () => {
  const result = contactSchema.safeParse({
    name: "Alex",
    email: "alex@example.com",
    message: "Valid message with sufficient length.",
    isAdmin: true,
  });

  assert.equal(result.success, false);
});

test("stripControlChars removes CR, LF, and NUL characters", () => {
  const sanitized = stripControlChars("Alex\r\nBcc: evil@example.com\0");
  assert.equal(sanitized.includes("\r"), false);
  assert.equal(sanitized.includes("\n"), false);
  assert.equal(sanitized.includes("\0"), false);
  assert.equal(sanitized, "Alex Bcc: evil@example.com");
});
