import { Link, useParams } from "react-router-dom";
import { LuArrowLeft, LuArrowRight, LuCheck, LuExternalLink } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import portfolioData from "../data/portfolioData";
import Seo from "../components/Seo";
import LinkButton from "../components/LinkButton";
import { isRealLink } from "../utils/links";
import NotFound from "./NotFound";

function Block({ title, children, index }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="mb-3 flex items-center gap-3 text-lg font-bold">
        <span className="font-mono text-xs text-accent">{String(index).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="text-base leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const { projects, personal } = portfolioData;
  const i = projects.findIndex((p) => p.slug === slug);
  const p = projects[i];
  if (!p) return <NotFound />;
  const cs = p.caseStudy || {};
  const next = projects[(i + 1) % projects.length];
  const hasSeparateLive = isRealLink(p.live) && p.live !== p.github;

  return (
    <main className="pt-24 pb-16 sm:pt-28 sm:pb-20">
      <Seo title={`${p.title} - Project Details | ${personal.name}`} description={p.description} image={p.image} />
      <article className="container-x max-w-4xl">
        <Link
          to={{ pathname: "/", hash: "#projects" }}
          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <LuArrowLeft aria-hidden="true" className="h-4 w-4" /> All projects
        </Link>

        <header className="mt-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="eyebrow">{p.category}</p>
            {p.badge && (
              <span className="rounded border border-line bg-surface px-2 py-0.5 text-xs font-medium text-muted">
                {p.badge}
              </span>
            )}
          </div>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            {p.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {cs.overview || p.description}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {hasSeparateLive && (
              <LinkButton href={p.live} variant="primary" icon={LuExternalLink}>
                Live Website
              </LinkButton>
            )}
            {isRealLink(p.github) && (
              <LinkButton
                href={p.github}
                variant={hasSeparateLive ? "outline" : "primary"}
                icon={FaGithub}
              >
                GitHub Repository
              </LinkButton>
            )}
          </div>
        </header>

        <div className="card mt-10 overflow-hidden">
          <img
            src={p.image}
            alt={`${p.title} main screenshot`}
            width="1200"
            height="750"
            className="w-full"
          />
        </div>

        <div className="mt-10">
          {cs.problem && <Block index={1} title="Problem">{cs.problem}</Block>}
          {cs.solution && <Block index={2} title="Solution">{cs.solution}</Block>}
          {cs.role && <Block index={3} title="My Role">{cs.role}</Block>}
          <Block index={4} title="Technologies">
            <ul className="flex flex-wrap gap-2">
              {p.technologies.map((t) => (
                <li key={t} className="chip !text-sm !px-3 !py-1">
                  {t}
                </li>
              ))}
            </ul>
          </Block>
          <Block index={5} title="Key Features">
            <ul className="grid gap-2 sm:grid-cols-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <LuCheck aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </Block>
          {cs.challenges?.length > 0 && (
            <Block index={6} title="Challenges & Solutions">
              <ul className="space-y-4">
                {cs.challenges.map((c, k) => (
                  <li key={k} className="card p-5">
                    <p className="text-sm font-semibold text-ink">
                      <span className="font-mono text-xs text-accent">Challenge · </span>
                      {c.challenge}
                    </p>
                    <p className="mt-2 text-sm">
                      <span className="font-mono text-xs text-accent">Solution · </span>
                      {c.solution}
                    </p>
                  </li>
                ))}
              </ul>
            </Block>
          )}
          {cs.result && <Block index={7} title="Outcome">{cs.result}</Block>}
          {cs.screenshots?.length > 0 && (
            <Block index={8} title="Screenshots">
              <div className="grid gap-4 sm:grid-cols-2">
                {cs.screenshots.map((s, k) => (
                  <img
                    key={s + k}
                    src={s}
                    alt={`${p.title} screenshot ${k + 1}`}
                    loading="lazy"
                    width="1200"
                    height="750"
                    className="card w-full"
                  />
                ))}
              </div>
            </Block>
          )}
        </div>

        {projects.length > 1 && (
          <Link
            to={`/projects/${next.slug}`}
            className="card group mb-12 mt-6 flex items-center justify-between p-5 transition-colors hover:border-accent/50"
          >
            <span>
              <span className="block font-mono text-xs text-accent">Next project</span>
              <span className="mt-1 block text-lg font-bold">{next.title}</span>
            </span>
            <LuArrowRight aria-hidden="true" className="h-5 w-5 text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        )}
      </article>
    </main>
  );
}
