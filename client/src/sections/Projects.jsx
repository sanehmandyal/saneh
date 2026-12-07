import { useMemo, useState } from "react";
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
        <SectionHeading
          id="projects-title"
          title="Projects"
          subtitle="A selection of personal, practice, and business website projects I have built."
        />

        <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
          {projectFilters.map((f) => {
            const on = f === filter;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={`min-h-[36px] rounded-md border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                  on
                    ? "border-accent bg-accent text-accent-fg"
                    : "border-line bg-surface text-muted hover:border-accent/60 hover:text-ink"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        {visible.length === 0 && (
          <p className="py-12 text-center text-muted">No projects in this category yet.</p>
        )}
      </div>
    </section>
  );
}
