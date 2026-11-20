import { isRealLink } from "../utils/links";

// External button. If the link is still a placeholder it renders a disabled button
// so nothing is broken before you fill in real URLs.
export default function LinkButton({ href, children, variant = "outline", size, download, className = "", icon: Icon }) {
  const cls = `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`;
  const inner = <>{Icon && <Icon aria-hidden="true" className="h-4 w-4" />}{children}</>;
  if (!isRealLink(href)) {
    return <span role="link" aria-disabled="true" title="Add this link in src/data/portfolioData.js" className={cls}>{inner}</span>;
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" download={download} className={cls}>
      {inner}
    </a>
  );
}
