// A value counts as "not filled in yet" if it's empty or still a [PLACEHOLDER].
export const isPlaceholder = (v) => !v || /\[.*\]/.test(String(v));
export const isRealLink = (v) => !isPlaceholder(v);

// "https://github.com/user" -> "user" (or "" if unset)
export const githubUsername = (v) => {
  if (isPlaceholder(v)) return "";
  const m = String(v).match(/github\.com\/([^/?#]+)/i);
  return m ? m[1] : "";
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const API_URL = import.meta.env.VITE_API_URL || "";
