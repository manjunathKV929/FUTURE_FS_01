import { ExternalLink, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-b border-[#e4e2dc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#163a5f]">
              Get In Touch
            </p>
            <h2
              id="contact-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#14171a] sm:text-3xl"
            >
              Contact
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4a5565]">
              Have an internship opportunity, full-stack role, or project
              collaboration in mind? Send a message using the form and I will
              follow up promptly.
            </p>

            <div className="mt-8 space-y-4 rounded-lg border border-[#e4e2dc] bg-white p-6">
              <h3 className="text-sm font-semibold text-[#14171a]">
                Direct Channels
              </h3>

              {SITE_CONFIG.contactEmail ? (
                <div className="flex items-center gap-2 text-sm text-[#4a5565]">
                  <Mail className="h-4 w-4 text-[#163a5f]" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-medium text-[#14171a] underline decoration-[#c8c4ba] underline-offset-4 hover:text-[#163a5f]"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </div>
              ) : (
                <p className="text-sm leading-relaxed text-[#4a5565]">
                  Use the contact form to reach my inbox directly without
                  exposing personal email details to automated scrapers.
                </p>
              )}

              {SITE_CONFIG.githubUrl || SITE_CONFIG.linkedinUrl ? (
                <div className="flex flex-wrap gap-4 border-t border-[#e4e2dc] pt-4 text-sm font-medium">
                  {SITE_CONFIG.githubUrl ? (
                    <a
                      href={SITE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#163a5f] underline underline-offset-4 hover:text-[#0f2944]"
                    >
                      GitHub
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                  {SITE_CONFIG.linkedinUrl ? (
                    <a
                      href={SITE_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#163a5f] underline underline-offset-4 hover:text-[#0f2944]"
                    >
                      LinkedIn
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          <ContactForm fallbackEmail={SITE_CONFIG.contactEmail} />
        </div>
      </div>
    </section>
  );
}
