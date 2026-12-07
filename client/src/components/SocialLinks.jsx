import portfolioData from "../data/portfolioData";
import { socialIcons } from "../utils/icons";
import { getEmailHref, isRealLink } from "../utils/links";

const labels = {
  github: "GitHub",
  linkedin: "LinkedIn",
  whatsapp: "WhatsApp",
  gmail: "Gmail",
  instagram: "Instagram",
  twitter: "X (Twitter)",
};

export default function SocialLinks({ className = "" }) {
  const { social, personal } = portfolioData;
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {Object.entries(social)
        .filter(([, url]) => url)
        .map(([key, url]) => {
          const Icon = socialIcons[key];
          if (!Icon) return null;
          const resolvedUrl = key === "gmail" ? getEmailHref(personal.email) : url;
          const ok = isRealLink(resolvedUrl);
          const isExternal = resolvedUrl.startsWith("http");
          const cls =
            "grid h-10 w-10 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-accent hover:text-accent";
          return (
            <li key={key}>
              {ok ? (
                <a
                  href={resolvedUrl}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={labels[key] || key}
                  className={cls}
                >
                  <Icon className="h-4 w-4" />
                </a>
              ) : (
                <span
                  aria-label={`${labels[key] || key} (link not set)`}
                  title="Add this link in portfolioData.js"
                  className={`${cls} opacity-50`}
                >
                  <Icon className="h-4 w-4" />
                </span>
              )}
            </li>
          );
        })}
    </ul>
  );
}
