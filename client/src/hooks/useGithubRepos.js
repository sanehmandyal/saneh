import { useEffect, useState } from "react";

// Optional live data from GitHub's PUBLIC API (no key required, nothing secret in the frontend).
// Falls back to the static `fallback` list on any error.
export default function useGithubRepos(username, enabled, fallback) {
  const [repos, setRepos] = useState(fallback);
  const [live, setLive] = useState(false);

  useEffect(() => {
    if (!enabled || !username) return;
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=30`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        const list = data
          .filter((r) => !r.fork)
          .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
          .slice(0, 3)
          .map((r) => ({
            name: r.name,
            description: r.description || "No description provided.",
            language: r.language || "-",
            stars: r.stargazers_count,
            forks: r.forks_count,
            url: r.html_url,
          }));
        if (list.length) { setRepos(list); setLive(true); }
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, [username, enabled]);

  return { repos, live };
}
