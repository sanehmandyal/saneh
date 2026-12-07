// A value counts as "not filled in yet" if it's empty or still a [PLACEHOLDER].
export const isPlaceholder = (v) => !v || /\[.*\]/.test(String(v));
export const isRealLink = (v) => !isPlaceholder(v);

// "https://github.com/user" -> "user" (or "" if unset)
export const githubUsername = (v) => {
  if (isPlaceholder(v)) return "";
  const m = String(v).match(/github\.com\/([^/?#]+)/i);
  return m ? m[1] : "";
};

// Opens native Mail/Gmail app on mobile, or Gmail web compose directly on desktop
export function getEmailHref(email, subject = "", body = "") {
  if (isPlaceholder(email)) return "";
  const isMobile =
    typeof navigator !== "undefined" &&
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (isMobile) {
    const params = new URLSearchParams();
    if (subject) params.set("subject", subject);
    if (body) params.set("body", body);
    const qs = params.toString();
    return `mailto:${email}${qs ? `?${qs}` : ""}`;
  }

  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: email,
  });
  if (subject) params.set("su", subject);
  if (body) params.set("body", body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const API_URL = import.meta.env.VITE_API_URL || "";
