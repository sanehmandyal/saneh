import { Link } from "react-router-dom";
import { LuArrowUpRight, LuExternalLink } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import LinkButton from "./LinkButton";
import { isRealLink } from "../utils/links";

export default function ProjectCard({ project }) {
  const { slug, title, badge, category, description, image, technologies, live, github, caseStudy } = project;
  const hasSeparateLive = isRealLink(live) && live !== github;

  return (
    <article className="group card flex h-full flex-col overflow-hidden transition-colors hover:border-accent/50">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg">
        <img
          src={image}
          alt={`Screenshot of ${title}`}
          loading="eager"
          width="1200"
          height="750"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-accent">
            {category}
          </p>
          {badge && (
            <span className="rounded border border-line bg-bg px-2 py-0.5 text-[11px] font-medium text-muted">
              {badge}
            </span>
          )}
        </div>

        <h3 className="mt-2 text-lg font-bold leading-snug text-ink">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

        <ul className="mt-4 mb-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {technologies.map((t) => (
            <li key={t} className="chip">{t}</li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-line/70 pt-4">
          {hasSeparateLive && (
            <LinkButton href={live} size="sm" variant="primary" icon={LuExternalLink}>
              Live Site
            </LinkButton>
          )}
          {isRealLink(github) && (
            <LinkButton
              href={github}
              size="sm"
              variant={hasSeparateLive ? "outline" : "primary"}
              icon={FaGithub}
            >
              GitHub
            </LinkButton>
          )}
          {caseStudy && (
            <Link
              to={`/projects/${slug}`}
              className="btn btn-ghost btn-sm ml-auto"
              aria-label={`View details for ${title}`}
            >
              Details <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
