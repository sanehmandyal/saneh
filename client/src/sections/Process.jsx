import portfolioData from "../data/portfolioData";
import SectionHeading from "../components/SectionHeading";

export default function Process() {
  const { process } = portfolioData;
  return (
    <section id="process" aria-labelledby="process-title" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading
          id="process-title"
          title={process.heading}
          subtitle={process.subheading}
        />
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s) => (
            <div key={s.number} className="border-t-2 border-line pt-4">
              <span className="font-mono text-xs font-semibold text-accent">{s.number}</span>
              <h3 className="mt-2 text-base font-bold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
