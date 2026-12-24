# Product Requirements Document (PRD)

## 1. Product overview

**Product:** Code With Manjunath — Professional Developer Portfolio  
**Owner:** Manjunath Krishnanand Vernekar  
**Positioning:** Full Stack Web Developer  
**Primary outcome:** Help a recruiter, internship reviewer, collaborator, or client quickly understand what the owner can build and how to contact them.

The portfolio is a professional proof-of-work website, not a generic template or a fictional résumé.

## 2. Problem statement

Visitors often have limited time. They need to quickly establish:
- Who the developer is and what role they are pursuing.
- Which technologies the developer can genuinely use.
- What projects demonstrate practical ability.
- What the developer personally contributed.
- Where they can view code, demos, résumé information, or contact details.

The site must answer these questions with clear hierarchy, accurate information, and low friction.

## 3. Goals and success criteria

### Goals
1. Communicate the developer's role and value proposition immediately.
2. Showcase real projects with meaningful descriptions and working links.
3. Present skills without exaggerated proficiency claims.
4. Explain education, interests, and career direction.
5. Provide a reliable contact method.
6. Work well on mobile, tablet, and desktop.
7. Be indexable, fast, accessible, and maintainable.

### Success criteria
- A first-time visitor can identify the developer and role within 5 seconds.
- A visitor can reach Projects, About, Skills, and Contact without confusion.
- Every displayed project link works and leads to the correct destination.
- Contact submissions provide clear success/failure feedback.
- No secrets, fake metrics, broken links, or placeholder copy are present in production.
- Core pages pass the quality checks in `TEST_PLAN.md`.

## 4. Target users

| User | Main question | Needed evidence |
|---|---|---|
| Recruiter | Is this candidate relevant? | Role, skills, education, projects, résumé |
| Engineering interviewer | Can this person build and reason about software? | Technical project details, architecture, code |
| Internship reviewer | Has the candidate completed practical work? | Genuine task/project evidence |
| Client/collaborator | Can this developer deliver? | Clear capabilities, project demos, contact path |

## 5. Information architecture

Recommended single-page structure:
1. Header/navigation
2. Hero/introduction
3. Selected projects
4. About me
5. Skills/technology stack
6. Services or areas of contribution (only if accurate)
7. Education / résumé
8. Contact
9. Footer

Navigation order requested:
**Services → Projects → About Me → Contact → Skills**

If the current site has a different stable structure, preserve it unless there is a clear usability reason to change it.

## 6. Functional requirements

### P0 — Must have
- **FR-01:** Homepage introduces the owner using the approved name and title.
- **FR-02:** Navigation links scroll to the correct section and work on touch devices.
- **FR-03:** Projects section displays real projects only.
- **FR-04:** Each project supports a title, concise problem statement, owner contribution, stack, status, and available demo/source links.
- **FR-05:** About section presents accurate education, background, interests, and goals.
- **FR-06:** Skills are grouped by category and reflect actual experience.
- **FR-07:** Contact section offers at least one working contact method.
- **FR-08:** Layout adapts to mobile, tablet, laptop, and wide screens.
- **FR-09:** All interactive controls have visible focus and usable labels.
- **FR-10:** Production build completes without errors or critical console errors.
- **FR-11:** Metadata, page title, description, canonical URL, and social preview metadata are configured.
- **FR-12:** All outbound links use correct destinations and safe external-link behavior.

### P1 — Strongly recommended
- **FR-13:** Contact form validates inputs and sends a notification through a secure server-side provider/API.
- **FR-14:** Résumé link points to a current, intentionally public PDF.
- **FR-15:** Project detail/case-study view explains challenge, approach, implementation, and lessons.
- **FR-16:** Respect reduced-motion preferences.
- **FR-17:** Add a custom not-found state if the application has multiple routes.
- **FR-18:** Add analytics only with privacy-conscious configuration and appropriate disclosure.

### P2 — Optional
- Blog or technical notes.
- Dark/light theme toggle.
- Project filtering.
- Downloadable project one-pagers.
- Custom domain.
- Internationalization.

## 7. Project-card content contract

Every project must contain:
- Name.
- One-sentence purpose.
- Problem or user need.
- What the owner personally implemented.
- Technologies actually used.
- Current status (prototype, in progress, completed, deployed).
- Demo URL, if deployed.
- Source repository URL, if public.
- Known limitations, when relevant.

Do not label a project “production-ready” unless it has been tested and deployed for real use. Do not invent users, performance improvements, revenue, awards, or impact figures.

## 8. Contact form requirements

Fields:
- Name (required).
- Email (required, validated).
- Message (required, length-limited).
- Optional attachment only if there is a clear use case and secure upload handling.

Behavior:
- Client-side validation for usability.
- Server-side validation as the authority.
- Rate limiting and abuse protection.
- Clear loading, success, and failure states.
- Never expose email-provider keys or private tokens in browser code.
- Do not store submissions unless there is a documented need and retention policy.

## 9. Non-functional requirements

- Performance: optimize images, fonts, scripts, and third-party requests.
- Reliability: contact failure must not silently appear successful.
- Security: follow `SECURITY_MODEL.md` and `THREAT_MODEL.md`.
- Accessibility: target WCAG 2.2 AA.
- Maintainability: reusable components, consistent naming, documented setup.
- SEO: semantic HTML, unique metadata, crawlable content.
- Privacy: publish only contact details the owner intentionally chooses to make public.

## 10. Out of scope for initial release

- User accounts or authentication.
- Admin dashboard.
- Public comments.
- Payment processing.
- Complex CMS.
- Storing sensitive visitor data.
- Claims of guaranteed hiring or client conversion.

## 11. Acceptance criteria

A release is acceptable when:
- All P0 functional requirements pass.
- Project information is owner-verified.
- Contact path is tested end-to-end.
- Mobile navigation and section scrolling work.
- Keyboard navigation and screen-reader labels are usable.
- No critical security or accessibility issues remain.
- GitHub repository and live URL are public and current.
