import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import portfolioData from "../data/portfolioData";

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el && value) el.setAttribute(attr, value);
};

// Lightweight per-page title / description / canonical updater (no extra dependency).
export default function Seo({ title, description, image }) {
  const { pathname } = useLocation();
  const baseUrl = (portfolioData.site?.url || "").replace(/\/$/, "");
  const pageUrl = baseUrl ? `${baseUrl}${pathname === "/" ? "/" : pathname}` : "";

  useEffect(() => {
    if (title) document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    if (pageUrl) {
      setMeta('link[rel="canonical"]', "href", pageUrl);
      setMeta('meta[property="og:url"]', "content", pageUrl);
    }
    if (image) {
      const fullImg = image.startsWith("http") || !baseUrl ? image : `${baseUrl}${image}`;
      setMeta('meta[property="og:image"]', "content", fullImg);
      setMeta('meta[name="twitter:image"]', "content", fullImg);
    }
  }, [title, description, image, pageUrl, baseUrl]);
  return null;
}
