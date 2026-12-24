import { SKILL_CATEGORIES } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 border-b border-[#e4e2dc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#163a5f]">
            Technical Stack
          </p>
          <h2
            id="skills-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#14171a] sm:text-3xl"
          >
            Skills
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4a5565]">
            Core languages, frameworks, tools, and computer science concepts I
            actively use and can reason about in code.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <section
              key={category.title}
              aria-label={category.title}
              className="rounded-lg border border-[#e4e2dc] bg-white p-6"
            >
              <h3 className="text-base font-semibold text-[#14171a]">
                {category.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-[#e4e2dc] bg-[#faf9f6] px-2.5 py-1 text-xs font-medium text-[#14171a]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
