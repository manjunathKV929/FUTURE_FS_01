# Design System and UI/UX Specification

## 1. Design direction

The portfolio should feel calm, confident, precise, and developer-led. Aim for a premium editorial/product-engineering aesthetic rather than a generic AI-generated dashboard.

Avoid:
- Excessive gradients, neon colors, glassmorphism, and blur panels.
- Oversized project images that push useful information below the fold.
- Decorative animation that interferes with reading.
- Fake terminal windows, fake metrics, and meaningless badges.
- Excessive rounded cards or inconsistent spacing.

## 2. Brand and content hierarchy

Brand: **Code With Manjunath**  
Name: **Manjunath Krishnanand Vernekar**  
Role: **Full Stack Web Developer**

Hero should state:
1. Name.
2. Clear professional role.
3. One honest sentence describing the kind of software the developer builds or is learning to build.
4. Primary action to view projects.
5. Secondary action to contact or view résumé, only if those destinations exist.

Do not invent years of experience, client count, employment history, or expertise.

## 3. Navigation

Requested order:
1. Services
2. Projects
3. About Me
4. Contact
5. Skills

Requirements:
- Clear active/hover/focus states.
- Mobile menu is keyboard operable.
- Menu closes after selecting a section.
- Anchor scrolling accounts for sticky-header height.
- Avoid navigation labels that point to missing sections.

## 4. Layout

- Use a consistent max-width content container.
- Use a clear spacing scale.
- Keep readable line lengths for paragraphs.
- Use a balanced hero with text as the primary focus.
- Use project cards with concise text and compact media.
- Keep section headings consistent.
- Ensure footer includes only useful links.

## 5. Responsive behavior

### Small mobile
- Single-column layout.
- No horizontal overflow.
- Comfortable tap targets.
- Navigation becomes a clear menu.
- Project actions remain visible and easy to tap.

### Tablet
- Use two-column layouts only when content remains readable.
- Avoid narrow text columns.

### Desktop
- Use whitespace intentionally.
- Maintain readable line lengths.
- Avoid excessive empty space or giant headings.

## 6. Motion

- Keep transitions short and purposeful.
- Respect `prefers-reduced-motion`.
- Do not require animation to understand content.
- Avoid parallax or scroll-jacking.
- Ensure focus indicators are not removed.

## 7. Interaction states

Every interactive element must define:
- Default state.
- Hover state (where applicable).
- Keyboard focus state.
- Active/pressed state.
- Disabled/loading state (where applicable).
- Error/success state for forms.

## 8. Personal photo

If a personal photo is used:
- Use an image approved by the owner.
- Do not materially alter identity or facial features.
- Crop responsively without distortion.
- Provide useful alt text if informative.
- Optimize file size and dimensions.

## 9. Quality bar

The final UI should be visually consistent, fast, readable, and credible. A simpler, fully polished interface is better than many incomplete visual effects.
