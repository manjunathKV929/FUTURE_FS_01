import { FileText, GraduationCap, Target } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";

interface AboutSectionProps {
  resumePdfHref: string | null;
}

export function AboutSection({ resumePdfHref }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 border-b border-[#e4e2dc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#163a5f]">
            Background
          </p>
          <h2
            id="about-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#14171a] sm:text-3xl"
          >
            About Me
          </h2>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-[#14171a]">
              {ABOUT_CONTENT.intro}
            </p>

            <div>
              <h3 className="text-base font-semibold text-[#14171a]">
                Development &amp; Technical Interests
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4a5565]">
                {ABOUT_CONTENT.interests.map((interest) => (
                  <li key={interest} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#163a5f]"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#e4e2dc] bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14171a]">
                <Target className="h-4 w-4 text-[#163a5f]" aria-hidden="true" />
                <h3>Career Objective</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#4a5565]">
                {ABOUT_CONTENT.careerObjective}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-[#e4e2dc] bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14171a]">
                <GraduationCap className="h-4 w-4 text-[#163a5f]" aria-hidden="true" />
                <h3>Education</h3>
              </div>
              <p className="mt-3 text-base font-semibold text-[#14171a]">
                {ABOUT_CONTENT.education.degree}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-[#4a5565]">
                {ABOUT_CONTENT.education.institution}
              </p>
              <p className="mt-3 inline-flex rounded-md border border-[#e4e2dc] bg-[#faf9f6] px-2.5 py-1 font-mono text-xs text-[#163a5f]">
                {ABOUT_CONTENT.education.status}
              </p>
            </div>

            <div
              id="resume"
              className="scroll-mt-24 rounded-lg border border-[#e4e2dc] bg-white p-6"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[#14171a]">
                <FileText className="h-4 w-4 text-[#163a5f]" aria-hidden="true" />
                <h3>Resume</h3>
              </div>
              {resumePdfHref ? (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a5565]">
                    View or download a copy of my current resume in PDF format.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={resumePdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center rounded-md bg-[#163a5f] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0f2944]"
                    >
                      View Resume
                      <span className="sr-only"> (opens PDF in a new tab)</span>
                    </a>
                    <a
                      href={resumePdfHref}
                      download
                      className="inline-flex min-h-10 items-center rounded-md border border-[#c8c4ba] bg-white px-4 py-2 text-sm font-medium text-[#14171a] transition-colors hover:bg-[#f3f1ec]"
                    >
                      Download PDF
                    </a>
                  </div>
                </>
              ) : (
                <p className="mt-2 text-sm leading-relaxed text-[#4a5565]">
                  My resume PDF is available on request. Please reach out through
                  the{" "}
                  <a
                    href="#contact"
                    className="font-medium text-[#163a5f] underline underline-offset-4 hover:text-[#0f2944]"
                  >
                    contact form
                  </a>{" "}
                  and I will share the latest copy directly.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
