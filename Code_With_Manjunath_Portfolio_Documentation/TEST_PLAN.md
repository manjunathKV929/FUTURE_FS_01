# Test Plan

## 1. Test objectives

Verify correctness, responsiveness, accessibility, security basics, performance, and deployment stability.

## 2. Functional tests

| ID | Test | Expected result |
|---|---|---|
| F-01 | Open homepage | Correct identity and role appear |
| F-02 | Select each navigation item | Correct section is reached |
| F-03 | Use mobile navigation | Menu opens, closes, and navigates correctly |
| F-04 | Open each project demo | Correct working destination |
| F-05 | Open each repository link | Correct public repository |
| F-06 | Open résumé link | Current PDF loads/downloads |
| F-07 | Submit valid contact form | Clear success state; notification arrives |
| F-08 | Submit invalid email | Validation error shown |
| F-09 | Submit empty required fields | Errors shown; no request accepted |
| F-10 | Simulate provider failure | Honest failure state and fallback contact method |
| F-11 | Reload production site | No broken assets or runtime errors |

## 3. Responsive tests

Test at representative widths:
- 320–375 px small mobile.
- 390–430 px modern mobile.
- 768 px tablet.
- 1024 px small laptop.
- 1280–1440 px desktop.
- 1920 px wide desktop.

Check overflow, menu behavior, typography, image cropping, card layout, and tap targets.

## 4. Accessibility tests

- Keyboard-only navigation.
- Visible focus.
- Heading structure.
- Form labels and error association.
- Contrast.
- Zoom/reflow.
- Reduced motion.
- Screen-reader smoke test.
- Automated accessibility scan.

## 5. Security tests

- Confirm no secrets in source or client bundle.
- Confirm server rejects malformed and oversized requests.
- Confirm rate limiting.
- Confirm no raw HTML rendering of visitor content.
- Confirm CORS policy is restrictive.
- Confirm errors do not expose stack traces or provider details.
- Confirm external links are correct.
- Run dependency audit using the package manager's supported command.

## 6. SEO and performance tests

- Verify title, description, canonical URL, social metadata.
- Verify robots and sitemap if configured.
- Check image optimization and layout shift.
- Run Lighthouse or equivalent against production.
- Inspect mobile performance.
- Check broken internal and external links.

## 7. Regression checklist

After each significant change:
- Build succeeds.
- Existing sections remain present.
- Navigation works.
- Contact path still works.
- No unrelated layout regressions.
- No unexpected dependency or configuration changes.

## 8. Release gate

Do not release if there are critical runtime errors, exposed secrets, broken primary navigation, misleading project claims, or a contact form that falsely reports success.
