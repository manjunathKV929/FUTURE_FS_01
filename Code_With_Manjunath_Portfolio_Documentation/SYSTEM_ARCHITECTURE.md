# System Architecture

## 1. Architecture principles

- Prefer the simplest architecture that satisfies the portfolio's needs.
- Keep public content static whenever possible.
- Do not introduce a database, backend, or authentication system without a real requirement.
- Keep secrets on the server or in managed provider configuration.
- Preserve the repository's current framework and conventions unless a migration is explicitly approved.

## 2. Logical architecture

```text
Visitor Browser
   |
   | HTTPS
   v
Frontend Application (React / existing framework)
   |-- Header and navigation
   |-- Hero
   |-- Projects
   |-- About / résumé
   |-- Skills
   |-- Contact UI
   |
   +---- Static assets (optimized images, icons, résumé)
   |
   +---- Optional HTTPS contact endpoint
              |
              | validation + rate limit
              v
         Email provider API
              |
              v
         Owner's configured inbox
```

A database is not required for the initial portfolio. If persistent contact-message storage is later required, document retention, access controls, deletion, and consent before adding it.

## 3. Frontend boundaries

Suggested component boundaries:
- `App` / page shell
- `SiteHeader`
- `HeroSection`
- `ProjectsSection`
- `ProjectCard`
- `AboutSection`
- `SkillsSection`
- `ServicesSection` (only when the offered services are accurate)
- `ResumeSection`
- `ContactSection`
- `ContactForm`
- `SiteFooter`

Keep content data separate from presentation, for example in typed objects or a content module. Avoid one huge component containing all page content and behavior.

## 4. Routing

A single-page portfolio can use anchor sections. Use stable IDs such as:
- `services`
- `projects`
- `about`
- `contact`
- `skills`

Use a router only if the application needs separate project pages, blog pages, or other distinct routes.

## 5. Contact data flow

1. Visitor fills out the form.
2. Browser performs basic usability validation.
3. Browser submits HTTPS request to the server endpoint.
4. Server validates type, length, format, and allowed fields.
5. Server applies rate limits and abuse controls.
6. Server sends a notification through the email provider.
7. Server returns a generic success or actionable failure response.
8. UI announces the result accessibly.

Do not trust client-side validation. Do not send provider credentials to the browser.

## 6. Hosting model

The existing deployment reference is a Vercel-hosted URL. Confirm the actual repository's framework and deployment settings before changing build configuration. Static frontend hosting is sufficient for a static portfolio. A serverless function or trusted form provider can handle contact submissions if needed.

## 7. Architecture decisions

| Decision | Default | Reason |
|---|---|---|
| Database | None initially | Avoid unnecessary complexity and personal-data storage |
| Authentication | None | Public portfolio does not need accounts |
| Content source | Local typed data / static content | Fast, reliable, easy to maintain |
| Contact | Server-side API or reputable form provider | Keeps credentials private |
| Hosting | Existing Vercel deployment if suitable | Preserve current deployment |
| Analytics | Optional | Add only when there is a clear need |

## 8. Failure handling

- Contact provider unavailable: show failure and offer a secondary contact method.
- Missing project URL: hide the corresponding link; do not render a dead button.
- Missing résumé: do not show a non-functional download control.
- Image failure: provide dimensions and a graceful fallback.
- JavaScript failure: keep essential content readable where the framework permits.

## 9. Future scaling

Add a CMS only if project updates become frequent and non-developer editing is needed. Add persistent message storage only with a clear purpose, limited access, retention schedule, and deletion process.
