# Technology Stack and Engineering Standards

## 1. Stack policy

The existing repository is the source of truth. Inspect `package.json`, lockfiles, source folders, build scripts, and deployment configuration before selecting or changing dependencies.

## 2. Recommended baseline

| Layer | Recommendation | Notes |
|---|---|---|
| UI | React | Use if already adopted or if starting fresh |
| Language | TypeScript | Prefer for maintainable components and data models |
| Styling | Existing CSS approach; CSS Modules or well-structured global CSS | Avoid unnecessary styling-library migrations |
| Build | Existing framework/build tool | Keep current build pipeline |
| Hosting | Vercel or current provider | Confirm project settings |
| Contact | Serverless endpoint or reputable form provider | Never expose API secrets |
| Email | Server-side email provider integration | Configure sender/domain correctly |
| Validation | Server-side schema validation | Client validation is supplementary |
| Testing | Existing test runner; add focused tests | Avoid installing multiple overlapping tools |

## 3. Engineering conventions

- Use semantic HTML elements.
- Prefer small, single-purpose components.
- Keep project content separate from component markup.
- Use descriptive names and consistent formatting.
- Avoid duplicated CSS and conflicting global selectors.
- Use responsive CSS rather than device-specific hacks.
- Use `button` for actions and `a` for navigation.
- Add explicit accessible labels to form controls.
- Do not suppress TypeScript or lint errors without a documented reason.
- Remove dead code only after confirming it is unused.

## 4. Dependency policy

Before adding a dependency:
1. Confirm the feature cannot be implemented safely with the current stack.
2. Check maintenance, license, bundle size, and security posture.
3. Prefer a small, established dependency.
4. Avoid paid dependencies unless explicitly approved.
5. Update the lockfile using the repository's package manager.

## 5. Image and font policy

- Use appropriately sized modern image formats where supported.
- Provide explicit width and height or aspect ratio to reduce layout shift.
- Use descriptive alt text for informative images; empty alt for decorative images.
- Avoid loading large hero images unnecessarily.
- Prefer a small number of font weights.
- Use system fallbacks.

## 6. Environment variables

Only server-side secrets belong in server environment variables. Never prefix secrets with a framework's public/client-exposure prefix.

Example names (placeholders only):
- `CONTACT_EMAIL_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Do not commit real `.env` files. Maintain `.env.example` with placeholder values only.
