import Image from "next/image";
import { ArrowRight, ExternalLink, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";

interface HeroSectionProps {
  profileImageSrc: string | null;
}

export function HeroSection({ profileImageSrc }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-[#e4e2dc] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#163a5f]">
              {SITE_CONFIG.brand}
            </p>
            <h1
              id="hero-heading"
              className="mt-3 text-3xl font-bold tracking-tight text-[#14171a] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
            >
              {SITE_CONFIG.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-[#163a5f] sm:text-xl">
              {SITE_CONFIG.title}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[#4a5565] sm:text-lg">
              {SITE_CONFIG.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#163a5f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f2944]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#c8c4ba] bg-white px-5 py-2.5 text-sm font-semibold text-[#14171a] transition-colors hover:bg-[#f3f1ec]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>

            {SITE_CONFIG.githubUrl || SITE_CONFIG.linkedinUrl ? (
              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium text-[#4a5565]">
                {SITE_CONFIG.githubUrl ? (
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-1.5 underline decoration-[#c8c4ba] underline-offset-4 transition-colors hover:text-[#163a5f] hover:decoration-[#163a5f]"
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
                    className="inline-flex min-h-10 items-center gap-1.5 underline decoration-[#c8c4ba] underline-offset-4 transition-colors hover:text-[#163a5f] hover:decoration-[#163a5f]"
                  >
                    LinkedIn
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="justify-self-start md:justify-self-end">
            {profileImageSrc ? (
              <div className="overflow-hidden rounded-lg border border-[#e4e2dc] bg-white p-1.5">
                <Image
                  src={profileImageSrc}
                  alt={`Portrait of ${SITE_CONFIG.name}, ${SITE_CONFIG.title}`}
                  width={240}
                  height={280}
                  priority
                  className="h-60 w-52 rounded-md object-cover object-top sm:h-64 sm:w-56"
                />
              </div>
            ) : (
              <aside
                aria-label="Developer summary card"
                className="w-full max-w-xs rounded-lg border border-[#e4e2dc] bg-white p-6 md:w-64"
              >
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 items-center justify-center rounded-md bg-[#163a5f] font-mono text-base font-semibold text-white"
                >
                  MV
                </div>
                <dl className="mt-5 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#5f6b7a]">
                      Discipline
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#14171a]">
                      Full-Stack Web Engineering
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#5f6b7a]">
                      Education
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#14171a]">
                      B.E. CSE, MITE Moodbidri
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#5f6b7a]">
                      Availability
                    </dt>
                    <dd className="mt-0.5 font-medium text-[#163a5f]">
                      Open to Internships &amp; Projects
                    </dd>
                  </div>
                </dl>
              </aside>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
