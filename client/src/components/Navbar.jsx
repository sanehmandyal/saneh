import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import portfolioData from "../data/portfolioData";
import { NAV_LINKS, isRealLink } from "../utils/links";
import useScrolled from "../hooks/useScrolled";
import useActiveSection from "../hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";

const ids = NAV_LINKS.map((l) => l.id);

export default function Navbar({ theme, onToggleTheme }) {
  const { personal } = portfolioData;
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const scrolled = useScrolled();
  const active = useActiveSection(ids, isHome);
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const to = (id) => ({ pathname: "/", hash: id === "home" ? "" : `#${id}` });
  const resumeOk = isRealLink(personal.resume);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? "border-line bg-bg/95 backdrop-blur-md" : "border-transparent bg-bg/80 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Main"
        className={`container-x flex items-center justify-between gap-4 transition-all duration-200 ${
          scrolled ? "h-14" : "h-16 sm:h-18"
        }`}
      >
        <Link
          to="/"
          className="font-display text-base font-bold tracking-tight text-ink hover:text-accent transition-colors shrink-0"
          aria-label={`${personal.name} - home`}
        >
          {personal.logoText || personal.name}
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <Link
                to={to(l.id)}
                aria-current={isHome && active === l.id ? "true" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isHome && active === l.id
                    ? "bg-accent/10 text-accent"
                    : "text-muted hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          {resumeOk && (
            <a href={personal.resume} download={personal.resumeFileName} className="btn btn-outline btn-sm">
              <LuDownload aria-hidden="true" className="h-3.5 w-3.5" /> Resume
            </a>
          )}
          <Link to={to("contact")} className="btn btn-primary btn-sm">
            Let&apos;s Talk
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-accent"
          >
            {open ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-bg lg:hidden"
        >
          <div className="container-x max-h-[calc(100vh-4rem)] overflow-y-auto py-4">
            <ul className="flex flex-col divide-y divide-line/60">
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <Link
                    to={to(l.id)}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[44px] items-center px-2 py-2.5 text-base font-medium transition-colors ${
                      isHome && active === l.id ? "text-accent" : "text-ink hover:text-accent"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Link to={to("contact")} onClick={() => setOpen(false)} className="btn btn-primary w-full">
                Let&apos;s Talk
              </Link>
              {resumeOk && (
                <a
                  href={personal.resume}
                  download={personal.resumeFileName}
                  className="btn btn-outline w-full"
                >
                  <LuDownload aria-hidden="true" className="h-4 w-4" /> Download Resume
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
