import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import portfolioData from "../data/portfolioData";
import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const { projects, projectFilters } = portfolioData;
  const [filter, setFilter] = useState("All");
  const featured = useMemo(() => projects.filter((p) => p.featured !== false), [projects]);
  const visible = filter === "All" ? featured : featured.filter((p) => p.filters.includes(filter));

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-pad">
      <div className="container-x">
        <SectionHeading id="projects-title" title="Projects" subtitle="A collection of web applications and client websites I have built." />

        <div role="group" aria-label="Filter projects" className="-mx-4 mb-10 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {projectFilters.map((f) => {
            const on = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-md border px-3.5 py-1.5 text-sm font-medium transition ${
                  on ? "border-accent bg-accent text-accent-fg" : "border-line bg-surface/60 text-muted hover:border-accent/50 hover:text-ink"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <LayoutGroup>
          <motion.div layout className="grid gap-6 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visible.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {visible.length === 0 && <p className="py-12 text-center text-muted">No projects in this category yet.</p>}
      </div>
    </section>
  );
}
