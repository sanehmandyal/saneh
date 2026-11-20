import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import portfolioData from "../data/portfolioData";
import { ServiceIcon } from "../utils/icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Services() {
  const { services } = portfolioData;
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad">
      <div className="container-x">
        <SectionHeading id="services-title" title={services.heading} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((s) => (
            <div key={s.title} className="card p-6 flex flex-col">
              <h3 className="text-lg font-bold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
