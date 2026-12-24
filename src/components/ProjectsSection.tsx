import { ExternalLink, FolderGit2 } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 border-b border-[#e4e2dc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#163a5f]">
            Selected Work
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#14171a] sm:text-3xl"
          >
            Projects
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4a5565]">
            Verified engineering work presented with the problem context, personal
            implementation details, architecture decisions, and current status.
          </p>
        </div>

        <div className="mt-10 grid gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="rounded-lg border border-[#e4e2dc] bg-white p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#e4e2dc] pb-5">
                <div>
                  <p className="font-mono text-xs font-medium text-[#163a5f]">
                    {project.category}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-[#14171a] sm:text-2xl">
                    {project.name}
                  </h3>
                </div>
                <span className="inline-flex items-center rounded-md border border-[#c8c4ba] bg-[#f3f1ec] px-2.5 py-1 font-mono text-xs font-medium text-[#14171a]">
                  Status: {project.status}
                </span>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#14171a]">
                {project.description}
              </p>

              <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-md bg-[#faf9f6] p-4 border border-[#e4e2dc]">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5f6b7a]">
                    Problem Being Solved
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#4a5565]">
                    {project.problem}
                  </dd>
                </div>

                <div className="rounded-md bg-[#faf9f6] p-4 border border-[#e4e2dc]">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5f6b7a]">
                    My Contribution
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#4a5565]">
                    {project.contribution}
                  </dd>
                </div>

                <div className="rounded-md bg-[#faf9f6] p-4 border border-[#e4e2dc] sm:col-span-2 lg:col-span-1">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[#5f6b7a]">
                    Engineering Decisions
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#4a5565]">
                    {project.engineeringDecisions}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e2dc] pt-5">
                <ul
                  aria-label={`${project.name} technology stack`}
                  className="flex flex-wrap gap-2"
                >
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-[#e4e2dc] bg-[#faf9f6] px-2.5 py-1 font-mono text-xs text-[#14171a]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[#163a5f] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0f2944]"
                    >
                      Live Demo
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}

                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-md border border-[#c8c4ba] bg-white px-4 py-2 text-sm font-medium text-[#14171a] transition-colors hover:bg-[#f3f1ec]"
                    >
                      <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                      GitHub
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-sm text-[#5f6b7a]">
          Additional academic and personal projects are added here only once their
          implementations, source repositories, and demos are verified for review.
        </p>
      </div>
    </section>
  );
}
