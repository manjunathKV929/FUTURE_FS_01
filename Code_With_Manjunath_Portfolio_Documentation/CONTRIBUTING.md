# Contributing Guide

This repository represents a personal professional portfolio. Changes must preserve accuracy, quality, privacy, and maintainability.

## Workflow

1. Read `README.md` and relevant specification files.
2. Inspect existing implementation before editing.
3. Create a focused branch for a change.
4. Make the smallest complete change.
5. Run relevant tests, lint, type-check, and build.
6. Review the diff for unrelated edits and accidental secrets.
7. Update documentation when behavior or setup changes.
8. Submit a pull request or merge only after review.

## Code standards

- Follow existing formatting and naming conventions.
- Prefer reusable components.
- Avoid unnecessary dependencies.
- Use semantic and accessible markup.
- Do not add fake content or metrics.
- Do not commit credentials or private visitor data.
- Keep the UI consistent with `DESIGN.md`.

## Commit messages

Use clear, action-oriented messages, for example:
- `feat: improve project case study layout`
- `fix: correct mobile navigation scrolling`
- `docs: update local setup instructions`
- `test: cover contact form validation`

## Review checklist

- [ ] Scope is limited to the requested change.
- [ ] No existing feature was unintentionally removed.
- [ ] Responsive behavior is checked.
- [ ] Accessibility is considered.
- [ ] Tests/build pass.
- [ ] Documentation is current.
- [ ] No secrets or unverified claims are included.
