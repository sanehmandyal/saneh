import { LuAward, LuGraduationCap } from "react-icons/lu";
import portfolioData from "../data/portfolioData";
import SectionHeading from "../components/SectionHeading";

export default function Experience() {
  const { experience } = portfolioData;
  const { education = [], certifications = [] } = experience;
  return (
    <section id="experience" aria-labelledby="exp-title" className="section-pad border-y border-line bg-surface">
      <div className="container-x">
        <SectionHeading id="exp-title" title={experience.heading || "Experience"} />

        <ol className="divide-y divide-line border-y border-line">
          {experience.items.map((e) => (
            <li
              key={`${e.period}-${e.title}`}
              className="grid gap-4 py-7 md:grid-cols-[240px_1fr] md:gap-8"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs font-medium text-accent">{e.period}</p>
                <p className="mt-1 text-sm font-medium text-muted">{e.company}</p>
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-bold text-ink sm:text-xl">{e.title}</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {(education.length > 0 || certifications.length > 0) && (
          <div className="mt-12">
            {education.length > 0 && (
              <div>
                <h3 className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  <LuGraduationCap aria-hidden="true" className="h-4 w-4" /> Education
                </h3>
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {education.map((e, i) => (
                    <div key={i} className="flex flex-col justify-between rounded-lg border border-line bg-bg/50 p-5">
                      <div>
                        <span className="font-mono text-xs font-medium text-accent">
                          {e.period}
                        </span>
                        <h4 className="mt-2 text-base font-bold text-ink">{e.title}</h4>
                      </div>
                      <p className="mt-2 text-sm text-muted">{e.institution}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certifications.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  <LuAward aria-hidden="true" className="h-4 w-4" /> Certifications
                </h3>
                <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                  {certifications.map((c, i) => (
                    <div key={i} className="rounded-lg border border-line bg-bg/50 p-5">
                      <p className="font-semibold text-ink">{c.title}</p>
                      <p className="mt-1 text-sm text-muted">
                        {c.issuer} · {c.year}
                      </p>
                    </div>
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
