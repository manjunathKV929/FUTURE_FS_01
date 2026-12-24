# AI Coding Assistant Rules

These rules apply whenever an AI coding assistant is used on this repository.

## 1. Mandatory first step

Before editing:
1. Read all relevant existing `.md` files.
2. Inspect the repository structure and current implementation.
3. Identify the actual framework, package manager, routes, components, and environment configuration.
4. Summarize the current state and planned minimal changes.
5. Identify risks and files that must not be modified.

Do not assume the repository matches this documentation. The actual codebase is authoritative for implementation details.

## 2. Scope control

- Implement only the requested task.
- Do not rewrite the entire application for convenience.
- Do not replace the framework or styling system without explicit approval.
- Do not modify unrelated files.
- Preserve existing working features and visual decisions unless the request requires a change.
- Avoid broad refactors during feature work.

## 3. Accuracy

- Never invent projects, achievements, clients, employment, testimonials, metrics, awards, or education details.
- Use placeholders for facts that require owner confirmation.
- Do not claim a feature works until it has been tested.
- Clearly label projects as concepts, prototypes, in progress, or deployed.

## 4. Security

- Never hardcode secrets.
- Never expose private environment variables to client code.
- Validate untrusted data on the server.
- Do not add insecure file uploads.
- Do not weaken CORS, CSP, authentication, or validation to make a demo work.
- Do not claim the website is impossible to hack.
- Follow `SECURITY_MODEL.md` and `THREAT_MODEL.md`.

## 5. UI quality

- Follow `DESIGN.md`.
- Prefer clean, professional, restrained design.
- Avoid excessive gradients, glassmorphism, neon, fake dashboards, and decorative clutter.
- Ensure responsive behavior and keyboard accessibility.
- Keep animation purposeful and respect reduced-motion preferences.

## 6. Implementation quality

- Reuse existing components and patterns.
- Keep components focused.
- Handle loading, empty, success, and error states.
- Use semantic HTML.
- Do not add dependencies without justification.
- Do not suppress errors without explaining why.

## 7. Validation after changes

Run the repository's applicable:
- Type check.
- Linter.
- Unit/integration tests.
- Production build.

If a command cannot run, state the exact reason. Never report a test as passed if it was not run.

## 8. Final response format

After implementation, report:
1. Files changed.
2. What changed.
3. What was intentionally left unchanged.
4. Commands/tests run and actual results.
5. Remaining issues or owner-provided details required.
6. Deployment steps, if relevant.

Do not say “everything is perfect” or “100% secure.” Provide evidence-based status.
