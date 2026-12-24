# Security Model

## 1. Security objectives

Protect:
- Owner's email-provider credentials and deployment secrets.
- Visitor-submitted contact information.
- Integrity of project links and published content.
- Availability and reliability of the portfolio.
- Owner's private information.

## 2. Trust boundaries

1. Visitor browser — untrusted.
2. Public frontend — public information only.
3. Serverless/API endpoint — trusted only after validation.
4. Email provider — external service.
5. Deployment platform and environment variables — privileged configuration.
6. Optional database/storage — private server-side data.

## 3. Required controls

### Secrets
- Store secrets in hosting-provider environment variables.
- Never commit `.env`, API keys, tokens, or private credentials.
- Never expose server secrets through public environment prefixes.
- Rotate a secret immediately if it is accidentally published.

### Input handling
- Validate all contact input on the server.
- Enforce length and request-size limits.
- Normalize and trim values.
- Escape output if content is ever rendered in an admin interface.
- Prevent header injection by using provider-supported structured fields.

### Abuse prevention
- Apply rate limits to contact submissions.
- Use spam controls where needed.
- Set provider quotas/alerts.
- Avoid sending arbitrary visitor-controlled email recipients.

### Browser security
- Use HTTPS.
- Set appropriate security headers where supported: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, and a restrictive `Permissions-Policy`.
- Use a Content Security Policy compatible with actual assets and providers; do not blindly copy a policy that breaks the site.
- Avoid unsafe HTML injection.
- Keep dependencies updated.

### Data protection
- Collect minimal data.
- Do not store contact messages unless necessary.
- Limit access to submissions.
- Define retention and deletion.
- Do not publish private contact or identity details.

### External links
- Verify destinations.
- Use safe external-link attributes when opening new tabs.
- Do not link to unknown downloads or deceptive redirects.

## 4. Privacy requirements

Provide a short privacy notice if collecting contact-form data. State:
- What is collected.
- Why it is collected.
- Which service processes it, where known.
- How long it is retained, if stored.
- How a visitor can request deletion or ask a privacy question.

Do not claim compliance certifications without evidence.

## 5. Release checklist

- [ ] No secrets in repository or client bundle.
- [ ] Environment variables configured only in trusted hosting settings.
- [ ] Contact endpoint validates server-side.
- [ ] Rate limiting/abuse controls are active.
- [ ] HTTPS is enabled.
- [ ] Security headers reviewed.
- [ ] Dependencies audited.
- [ ] Public data reviewed for privacy.
- [ ] Error responses reveal no internal details.
