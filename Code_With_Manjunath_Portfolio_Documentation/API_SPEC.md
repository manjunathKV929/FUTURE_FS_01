# API Specification

## 1. Scope

The portfolio does not need a general-purpose backend. This document defines an optional contact endpoint.

## 2. Endpoint

`POST /api/contact`

### Request

Content type: `application/json`

```json
{
  "name": "Visitor name",
  "email": "visitor@example.com",
  "message": "A message for the portfolio owner."
}
```

### Validation
- `name`: required string, trimmed, 1–100 characters.
- `email`: required valid email, max 254 characters.
- `message`: required string, trimmed, 10–5000 characters.
- Reject unexpected fields unless explicitly supported.
- Reject malformed JSON and unsupported content types.
- Enforce a request body size limit.

### Success response

HTTP `200` or `202`:

```json
{
  "success": true,
  "message": "Your message was submitted successfully."
}
```

### Validation failure

HTTP `400`:

```json
{
  "success": false,
  "message": "Please check the submitted fields."
}
```

### Rate limit

HTTP `429`:

```json
{
  "success": false,
  "message": "Please wait before submitting another message."
}
```

### Server/provider failure

HTTP `500` or `503`:

```json
{
  "success": false,
  "message": "The message could not be sent. Please try another contact method."
}
```

Do not return provider error details, stack traces, environment values, or internal identifiers to the browser.

## 3. Server behavior

1. Enforce HTTPS at the hosting layer.
2. Parse and validate the request.
3. Apply rate limiting and abuse controls.
4. Send email using a server-side provider SDK/API.
5. Use a verified sender identity.
6. Avoid placing untrusted input in email headers.
7. Log operational failures without logging full message contents unnecessarily.
8. Return a generic response.

## 4. Spam protection

Use layered controls appropriate to traffic:
- Rate limiting.
- Honeypot field or reputable challenge provider when necessary.
- Server-side validation.
- Provider quotas and alerting.

Do not rely on a hidden frontend field as the only spam defense.

## 5. CORS and CSRF

For a same-origin endpoint, avoid permissive CORS. If cross-origin requests are required, allow only known origins. Assess CSRF protections based on the actual authentication/cookie model; do not add meaningless CSRF complexity to a stateless same-origin endpoint.

## 6. Attachment policy

Attachments are excluded from the initial API. If introduced, specify allowed file types, size limits, private storage, malware scanning where feasible, retention, and access authorization before implementation.
