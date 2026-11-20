import { LuAward, LuGraduationCap } from "react-icons/lu";
import portfolioData from "../data/portfolioData";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Experience() {
  const { experience } = portfolioData;
  const { education = [], certifications = [] } = experience;
  return (
    <section id="experience" aria-labelledby="exp-title" className="section-pad border-y border-line bg-surface/30">
      <div className="container-x">
        <SectionHeading id="exp-title" title={experience.heading || "Experience"} />

        <ol className="relative ml-3 space-y-8 border-l border-line pl-8">
          {experience.items.map((e) => (
            <Reveal as="li" key={`${e.period}-${e.title}`} className="relative">
              <span aria-hidden="true" className="absolute -left-[2.45rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-bg ring-4 ring-bg" />
              <p className="font-mono text-xs text-accent">{e.period}</p>
              <h3 className="mt-1 text-xl font-bold">{e.title}</h3>
              <p className="text-sm text-muted">{e.company}</p>
              <ul className="mt-4 grid gap-2 text-sm text-muted sm:grid-cols-2">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-2"><span aria-hidden="true" className="font-mono text-accent">›</span>{p}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        {(education.length > 0 || certifications.length > 0) && (
          <div className="mt-14">
            {education.length > 0 && (
              <div>
                <h3 className="mb-5 flex items-center gap-2 font-mono text-sm font-semibold uppercase tracking-wider text-accent">
                  <LuGraduationCap aria-hidden="true" className="h-4 w-4" /> Education
                </h3>
                <div className={`grid gap-5 ${certifications.length > 0 ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
                  {education.map((e, i) => (
                    <Reveal key={i} delay={i * 0.05} className="card p-6 flex flex-col justify-between">
                      <div>
                        <span className="inline-block rounded bg-accent/10 px-2 py-0.5 font-mono text-xs font-semibold text-accent">
                          {e.period}
                        </span>
                        <h4 className="mt-3 font-bold text-ink text-base">{e.title}</h4>
                      </div>
                      <p className="mt-2 text-sm text-muted">{e.institution}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
            {certifications.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-4 flex items-center gap-2 font-mono text-sm text-accent">
                  <LuAward aria-hidden="true" className="h-4 w-4" /> Certifications
                </h3>
                <div className="grid gap-5 sm:grid-cols-2">
                  {certifications.map((c, i) => (
                    <Reveal key={i} delay={0.07} className="card p-6">
                      <p className="font-semibold text-ink">{c.title}</p>
                      <p className="text-sm text-muted">{c.issuer} · {c.year}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
