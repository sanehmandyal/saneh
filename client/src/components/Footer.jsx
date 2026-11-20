import { Link } from "react-router-dom";
import portfolioData from "../data/portfolioData";
import { NAV_LINKS } from "../utils/links";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const { personal, footer } = portfolioData;
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="font-display text-xl font-extrabold">{personal.name}</p>
          <p className="mt-1 font-mono text-xs text-accent">{personal.role}</p>
          <p className="mt-4 max-w-sm text-sm text-muted">{footer.description}</p>
          <p className="mt-2 text-sm italic text-muted">{personal.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Navigate</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <Link to={{ pathname: "/", hash: l.id === "home" ? "" : `#${l.id}` }} className="text-muted transition hover:text-accent">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Connect</p>
          <SocialLinks />
        </div>
      </div>
      <div className="border-t border-line py-5">
        <div className="container-x flex flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
          <p>© {footer.copyrightYear} {personal.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy-policy" className="transition hover:text-accent">Privacy Policy</Link>
            <span aria-hidden="true" className="text-line">·</span>
            <Link to="/terms-and-conditions" className="transition hover:text-accent">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
