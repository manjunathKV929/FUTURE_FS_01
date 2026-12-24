# Code With Manjunath — Full Stack Developer Portfolio

Official personal developer portfolio for **Manjunath Krishnanand Vernekar** (**Code With Manjunath**), built with Next.js App Router, React, TypeScript, Tailwind CSS, Zod, and Resend.

Live URL reference: <https://codewithmanjunath-mkv-cwm.vercel.app/>

## Key Features

- **Navigation & Layout:** Smooth, keyboard-accessible section navigation (`Services`, `Projects`, `About Me`, `Contact`, `Skills`) with active section tracking and responsive mobile drawer.
- **Verified Content Architecture:** Typed project, service, and skill modules (`src/data/portfolio.ts`) separating content from presentation, with zero fabricated metrics or fake proficiency bars.
- **Optional Asset Guards:** Server-side checks (`src/lib/assets.ts`) ensure profile images (`public/images/profile.*`) and resume PDFs (`public/resume/Manjunath-Vernekar-Resume.pdf` or `public/resume.pdf`) are only rendered when present on disk.
- **Secure Contact Workflow:** `POST /api/contact` enforces JSON content-type, payload size limits (16 KB), strict Zod schema validation, honeypot spam filtering, sliding-window rate limiting, CR/LF header sanitization, and server-side email delivery via Resend.
- **SEO & Accessibility:** Metadata API, `robots.txt`, `sitemap.xml`, dynamic Open Graph image, `Person` JSON-LD structured data, skip-to-content link, visible focus indicators, and `prefers-reduced-motion` support.
- **Security Headers:** Configured in `next.config.ts` (`Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`).

## Local Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure environment variables by copying `.env.example` to `.env.local`:

   ```bash
   cp .env.example .env.local
   ```

   Set your server-side email credentials and optional public profile links:

   - `RESEND_API_KEY`: Server-side Resend API key (never prefix with `NEXT_PUBLIC_`).
   - `CONTACT_TO_EMAIL`: Destination inbox for contact submissions.
   - `CONTACT_FROM_EMAIL`: Verified sender identity for Resend.
   - `NEXT_PUBLIC_SITE_URL`: Canonical production URL.
   - `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_PORTFOLIO_REPO_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`: Optional public links.

3. Optional owner assets:

   - Profile photo: place at `public/images/profile.jpg` (or `.webp`, `.png`, `.jpeg`).
   - Resume PDF: place at `public/resume/Manjunath-Vernekar-Resume.pdf` (or `public/resume.pdf`).

4. Run the development server:

   ```bash
   npm run dev
   ```

## Verification Scripts

- `npm test` — Run unit and contact-service integration tests with Node's native test runner.
- `npm run typecheck` — Run TypeScript compiler checks (`tsc --noEmit`).
- `npm run lint` — Run ESLint (`eslint-config-next`).
- `npm run build` — Build the production Next.js application.
