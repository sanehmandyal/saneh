import portfolioData from "../data/portfolioData";
import { SkillIcon } from "../utils/icons";
import SectionHeading from "../components/SectionHeading";

export default function Skills() {
  const { skills } = portfolioData;
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad border-y border-line bg-surface">
      <div className="container-x">
        <SectionHeading
          id="skills-title"
          title="Skills"
          subtitle="Technologies and tools I use to build websites and full-stack web applications."
        />
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.category} className="rounded-lg border border-line bg-bg/50 p-5">
              <h3 className="border-b border-line pb-3 text-xs font-semibold uppercase tracking-wider text-accent">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((s) => (
                  <li key={s.name} className="flex items-center gap-3 text-sm font-medium text-ink">
                    <SkillIcon name={s.icon} className="h-4 w-4 shrink-0 text-accent" />
                    <span className="min-w-0 break-words">{s.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
