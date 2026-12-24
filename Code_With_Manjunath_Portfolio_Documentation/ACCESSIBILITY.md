# Accessibility Requirements

## 1. Target

Aim for WCAG 2.2 AA. Accessibility must be considered during implementation, not added only at the end.

## 2. Keyboard

- All links, buttons, menus, and form controls are keyboard accessible.
- Focus order follows visual and reading order.
- Focus indicators are clearly visible.
- No keyboard traps.
- Escape closes modal/menu overlays where applicable.
- Skip link moves focus to main content.

## 3. Semantics and screen readers

- Use semantic landmarks.
- Use headings in logical order.
- Provide accessible names for controls.
- Associate labels and error messages with form fields.
- Announce form submission status using an appropriate live region.
- Do not use color alone to communicate meaning.
- Use descriptive link labels.

## 4. Visual design

- Maintain sufficient text and UI contrast.
- Support browser zoom and text resizing.
- Avoid tiny text and cramped tap targets.
- Do not rely on hover to reveal essential information.
- Ensure content reflows without horizontal scrolling at narrow widths.

## 5. Images and motion

- Informative images need meaningful alt text.
- Decorative images use empty alt text.
- Respect `prefers-reduced-motion`.
- Avoid flashing content.
- Do not autoplay audio or video.

## 6. Forms

- Every field has a visible or programmatic label.
- Required fields are identified in text.
- Errors explain how to fix the issue.
- Focus moves appropriately when submission fails.
- Success/failure is announced to assistive technology.

## 7. Testing

Perform keyboard-only review, browser zoom review, automated accessibility checks, and at least one screen-reader smoke test when feasible. Automated tools do not replace manual testing.
