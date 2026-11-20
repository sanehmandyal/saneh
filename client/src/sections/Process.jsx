import portfolioData from "../data/portfolioData";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Process() {
  const { process } = portfolioData;
  return (
    <section id="process" aria-labelledby="process-title" className="section-pad border-t border-line">
      <div className="container-x">
        <SectionHeading id="process-title" title={process.heading} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((s) => (
            <div key={s.number} className="card p-5">
              <span className="font-mono text-xs text-accent font-semibold">{s.number}.</span>
              <h3 className="mt-2 text-base font-bold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
