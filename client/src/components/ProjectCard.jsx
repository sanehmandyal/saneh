import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowUpRight, LuExternalLink, LuCheck } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import LinkButton from "./LinkButton";

export default function ProjectCard({ project }) {
  const { slug, title, category, description, image, technologies, features, live, github, caseStudy } = project;
  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      whileHover={{ y: -2 }}
      className="group card flex flex-col overflow-hidden transition-all hover:border-accent/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-bg">
        <img
          src={image}
          alt={`Screenshot of the ${title} project`}
          loading="lazy"
          decoding="async"
          width="1200"
          height="750"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
        <span className="absolute left-3 top-3 rounded-md border border-line bg-bg/90 px-2.5 py-1 font-mono text-[11px] text-accent backdrop-blur">
          {category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
          {technologies.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-2 pt-2 border-t border-line/60">
          <LinkButton href={live} size="sm" variant="primary" icon={LuExternalLink}>View Project</LinkButton>
          <LinkButton href={github} size="sm" icon={FaGithub}>GitHub</LinkButton>
          {caseStudy && (
            <Link to={`/projects/${slug}`} className="btn btn-ghost btn-sm ml-auto text-xs" aria-label={`Details: ${title}`}>
              Details <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}
