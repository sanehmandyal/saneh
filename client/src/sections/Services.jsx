import portfolioData from "../data/portfolioData";

export default function Services() {
  const { services } = portfolioData;
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad border-y border-line bg-surface">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4 min-w-0">
          <h2 id="services-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
            {services.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {services.subheading}
          </p>
        </div>

        <div className="lg:col-span-8 min-w-0">
          <ul className="divide-y divide-line border-y border-line">
            {services.items.map((s) => (
              <li key={s.title} className="py-5 first:pt-4 last:pb-4">
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                  {s.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
