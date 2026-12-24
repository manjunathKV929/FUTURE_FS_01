# SEO and Discoverability Requirements

## 1. Objectives

Help people searching for the developer's name or professional brand find the official portfolio. Make project pages and descriptions understandable to search engines and humans.

## 2. Metadata

Recommended:
- Title: `Manjunath Krishnanand Vernekar | Full Stack Web Developer`
- Description: A concise, accurate summary of the developer's current focus and selected work.
- Canonical URL: the verified production URL.
- Open Graph title, description, and image.
- Social card metadata appropriate to the platform.
- Favicon and web app metadata where relevant.

Do not stuff keywords or repeat the name unnaturally.

## 3. Semantic structure

- One clear primary heading per page.
- Logical heading hierarchy.
- Semantic `header`, `nav`, `main`, `section`, and `footer`.
- Descriptive link text.
- Text content should not exist only inside images.
- Project titles and descriptions should be crawlable.

## 4. Technical SEO

- Ensure production pages are indexable.
- Avoid accidental `noindex` in production.
- Add `robots.txt` and sitemap when appropriate.
- Use a canonical URL.
- Redirect obsolete URLs intentionally.
- Keep the site mobile-friendly.
- Optimize Core Web Vitals and avoid layout shifts.
- Use descriptive image filenames and alt text.
- Return correct status codes for routes.

## 5. Structured data

Consider `Person` structured data only with accurate public information. Do not include private address, birth date, or unverified credentials. Validate JSON-LD before release.

## 6. Content strategy

- Use the exact professional name and role naturally.
- Describe each project in original, specific language.
- Link to public repositories and demos.
- Keep content current.
- Do not create fake testimonials, client logos, awards, or employment history.

## 7. Verification

- Inspect page title and metadata in production.
- Test social preview metadata.
- Verify canonical URL and robots directives.
- Check broken links.
- Use search-engine webmaster tools only if the owner chooses to set them up.
