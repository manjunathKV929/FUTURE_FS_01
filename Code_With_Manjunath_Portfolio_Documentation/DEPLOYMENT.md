# Setup and Deployment Guide

## 1. Before setup

Inspect the repository to identify:
- Framework and runtime version.
- Package manager and lockfile.
- Build and development scripts.
- Required environment variables.
- Hosting project configuration.

Do not assume npm, pnpm, yarn, or a specific framework until verified.

## 2. Local setup

1. Clone the public repository.
2. Install the runtime version specified by the project.
3. Install dependencies using the package manager matching the lockfile.
4. Copy `.env.example` to the local environment file if one exists.
5. Add local-only values for required server variables.
6. Start the development server using the repository's documented script.
7. Run lint, type-check, tests, and production build where scripts exist.

Never commit the local environment file.

## 3. Environment configuration

Example placeholders:
```env
CONTACT_EMAIL_API_KEY=replace_with_local_secret
CONTACT_TO_EMAIL=owner@example.com
CONTACT_FROM_EMAIL=verified_sender@example.com
```

These names are illustrative. Match the actual implementation. Do not use fake values in production and do not expose secrets to browser code.

## 4. GitHub

- Keep the repository public if required by the task.
- Include source code, README, and documentation.
- Include `.gitignore`.
- Include `.env.example` with placeholders only.
- Do not commit build artifacts unless the framework requires them.
- Check commit history for accidentally committed credentials before making the repository public.

## 5. Vercel deployment

The existing live URL is a Vercel URL. Confirm that the correct GitHub repository is connected.

Typical deployment checklist:
1. Import/connect the repository.
2. Confirm framework preset and root directory.
3. Confirm install/build/output settings.
4. Add required environment variables in project settings.
5. Deploy a preview.
6. Test the preview thoroughly.
7. Promote/deploy production.
8. Verify the live URL and contact flow.

Exact settings depend on the actual framework and repository structure.

## 6. Post-deployment checks

- Homepage loads over HTTPS.
- All sections and assets load.
- Navigation works on mobile.
- Project links are correct.
- Contact submission works end-to-end.
- Metadata and social preview are correct.
- No secrets appear in page source or network responses.
- Production build and hosting logs show no critical errors.

## 7. Rollback

Keep the last known-good deployment available. If a release breaks core functionality, roll back through the hosting provider and investigate using preview deployments before retrying.
