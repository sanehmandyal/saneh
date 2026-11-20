import { motion } from "framer-motion";
import portfolioData from "../data/portfolioData";
import { SkillIcon } from "../utils/icons";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function Skills() {
  const { skills } = portfolioData;
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-pad border-y border-line bg-surface/30">
      <div className="container-x">
        <SectionHeading id="skills-title" title="Skills" subtitle="Technologies I use to build full-stack web applications." />
        <div className="grid gap-6 md:grid-cols-2">
          {skills.map((group, gi) => (
            <div key={group.category} className="card p-5 sm:p-6">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-accent">
                {group.category}
              </h3>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {group.items.map((s) => (
                  <li
                    key={s.name}
                    className="flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink"
                  >
                    <SkillIcon name={s.icon} className="h-5 w-5 text-accent shrink-0" />
                    <span>{s.name}</span>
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
