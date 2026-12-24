import { SERVICES } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-b border-[#e4e2dc] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-[#163a5f]">
            Capabilities
          </p>
          <h2
            id="services-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#14171a] sm:text-3xl"
          >
            Services
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4a5565]">
            Focused web development capabilities grounded in practical full-stack
            implementation, accessibility, and clean engineering standards.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="flex flex-col rounded-lg border border-[#e4e2dc] bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-[#14171a]">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4a5565]">
                {service.summary}
              </p>
              <ul className="mt-4 space-y-2 border-t border-[#e4e2dc] pt-4 text-sm text-[#14171a]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#163a5f]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
