import { Link } from "react-router-dom";
import portfolioData from "../data/portfolioData";
import { NAV_LINKS } from "../utils/links";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const { personal, footer } = portfolioData;
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        <div className="sm:col-span-2 lg:col-span-5">
          <p className="font-display text-lg font-bold text-ink">{personal.name}</p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wider text-accent">{personal.role}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{footer.description}</p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-4">
          <p className="eyebrow mb-3">Navigation</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <Link
                  to={{ pathname: "/", hash: l.id === "home" ? "" : `#${l.id}` }}
                  className="text-muted transition-colors hover:text-accent"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <p className="eyebrow mb-3">Connect</p>
          <SocialLinks />
        </div>
      </div>

      <div className="border-t border-line py-5 pb-20 sm:pb-6">
        <div className="container-x flex flex-col items-start justify-between gap-3 text-xs text-muted sm:flex-row sm:items-center sm:pr-36">
          <p>&copy; {footer.copyrightYear} {personal.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="transition-colors hover:text-accent">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-line">/</span>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-accent">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
