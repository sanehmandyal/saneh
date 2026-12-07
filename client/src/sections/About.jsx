import { LuGraduationCap, LuMapPin } from "react-icons/lu";
import portfolioData from "../data/portfolioData";

export default function About() {
  const { about, personal } = portfolioData;
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4 min-w-0">
          <h2 id="about-title" className="text-2xl font-bold tracking-tight sm:text-3xl">
            {about.heading}
          </h2>
          <div className="mt-5 space-y-3 text-sm text-muted">
            <p className="flex items-start gap-2.5">
              <LuGraduationCap aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                <span className="block font-medium text-ink">{personal.degree}</span>
                <span>{personal.college}</span>
              </span>
            </p>
            <p className="flex items-start gap-2.5">
              <LuMapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>{personal.location}</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-8 min-w-0 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
