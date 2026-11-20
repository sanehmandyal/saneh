import portfolioData from "../data/portfolioData";
import { ServiceIcon } from "../utils/icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function WhyMe() {
  const { whyMe } = portfolioData;
  return (
    <section id="why-me" aria-labelledby="why-title" className="section-pad">
      <div className="container-x">
        <SectionHeading eyebrow="07 / why me" id="why-title" title={whyMe.heading} />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyMe.items.map((w, i) => (
            <Reveal as="li" key={w.title} delay={(i % 3) * 0.07} className="card flex gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"><ServiceIcon name={w.icon} className="h-5 w-5" /></span>
              <div>
                <h3 className="font-bold">{w.title}</h3>
                <p className="mt-1 text-sm text-muted">{w.description}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
