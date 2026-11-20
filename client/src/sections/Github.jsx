import { LuGitFork, LuStar } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import portfolioData from "../data/portfolioData";
import { githubUsername, isRealLink } from "../utils/links";
import useGithubRepos from "../hooks/useGithubRepos";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import LinkButton from "../components/LinkButton";

export default function Github() {
  const { github, social } = portfolioData;
  const username = github.username || githubUsername(social.github);
  const { repos, live } = useGithubRepos(username, github.useLiveData, github.featuredRepos);
  const chartUrl = username ? `https://ghchart.rshah.org/2dd4bf/${encodeURIComponent(username)}` : null;

  return (
    <section id="github" aria-labelledby="gh-title" className="section-pad border-t border-line bg-surface/30">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading id="gh-title" title="GitHub Activity" />
          <Reveal className="mb-12"><LinkButton href={social.github} icon={FaGithub}>View GitHub Profile</LinkButton></Reveal>
        </div>

        <Reveal className="card mb-6 p-5 sm:p-6">
          <p className="eyebrow mb-4">Contribution activity</p>
          {chartUrl ? (
            <div className="overflow-x-auto">
              <img src={chartUrl} alt={`GitHub contribution graph for ${username}`} loading="lazy" className="min-w-[640px] w-full" />
            </div>
          ) : (
            <div>
              <div aria-hidden="true" className="grid grid-flow-col grid-rows-7 gap-1 overflow-hidden">
                {Array.from({ length: 53 * 7 }).map((_, i) => <span key={i} className="h-2.5 w-2.5 rounded-[3px] bg-line sm:h-3 sm:w-3" />)}
              </div>
              <p className="mt-4 font-mono text-xs text-muted">Add your username in <code className="text-accent">github.username</code> (portfolioData.js) to show your real contribution graph.</p>
            </div>
          )}
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-3">
          {repos.map((r, i) => (
            <Reveal as="li" key={`${r.name}-${i}`} delay={i * 0.07} className="card flex flex-col p-5 transition hover:-translate-y-1 hover:border-accent/50">
              <p className="flex items-center gap-2 font-mono text-sm text-accent"><FaGithub aria-hidden="true" className="h-4 w-4" /> {r.name}</p>
              <p className="mt-3 flex-1 text-sm text-muted">{r.description}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted">
                <span className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><LuStar aria-hidden="true" className="h-3.5 w-3.5" />{r.stars}</span>
                  <span className="flex items-center gap-1"><LuGitFork aria-hidden="true" className="h-3.5 w-3.5" />{r.forks}</span>
                </span>
                <span className="chip">{r.language}</span>
              </div>
              {isRealLink(r.url) && <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-4 text-sm font-semibold text-accent hover:underline" aria-label={`Open ${r.name} on GitHub`}>View repository →</a>}
            </Reveal>
          ))}
        </ul>
        {live && <p className="mt-4 text-xs text-muted">Showing live data from the GitHub public API.</p>}
      </div>
    </section>
  );
}
