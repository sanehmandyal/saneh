import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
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
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  const to = (id) => ({ pathname: "/", hash: id === "home" ? "" : `#${id}` });
  const resumeOk = isRealLink(personal.resume);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled || open ? "border-line bg-bg/80 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main" className={`container-x flex items-center justify-between transition-all duration-300 ${scrolled ? "h-14" : "h-20"}`}>
        <Link to="/" className="font-mono text-sm font-medium tracking-tight sm:text-base" aria-label={`${personal.name} - home`}>
          <span className="text-accent">{personal.logoText || personal.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <Link
                to={to(l.id)}
                aria-current={isHome && active === l.id ? "true" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm transition ${
                  isHome && active === l.id ? "bg-accent/10 text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          {resumeOk && (
            <a href={personal.resume} download={personal.resumeFileName} className="btn btn-outline btn-sm">
              <LuDownload aria-hidden="true" className="h-3.5 w-3.5" /> Download Resume
            </a>
          )}
          <Link to={to("contact")} className="btn btn-primary btn-sm">Let&apos;s Talk</Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-surface/60"
          >
            {open ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="container-x max-h-[calc(100vh-4rem)] overflow-y-auto pb-6 pt-2">
              <ul className="flex flex-col">
                {NAV_LINKS.map((l) => (
                  <li key={l.id}>
                    <Link
                      to={to(l.id)}
                      onClick={() => setOpen(false)}
                      className={`block rounded-xl px-3 py-3 text-base font-medium ${isHome && active === l.id ? "text-accent" : "text-ink"}`}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <Link to={to("contact")} onClick={() => setOpen(false)} className="btn btn-primary">Let&apos;s Talk</Link>
                {resumeOk && (
                  <a href={personal.resume} download={personal.resumeFileName} className="btn btn-outline">
                    <LuDownload aria-hidden="true" className="h-4 w-4" /> Download Resume
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
