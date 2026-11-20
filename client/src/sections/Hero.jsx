import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { LuArrowRight, LuDownload } from "react-icons/lu";
import portfolioData from "../data/portfolioData";
import { isRealLink } from "../utils/links";
import SocialLinks from "../components/SocialLinks";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative pt-28 sm:pt-36 pb-12 sm:pb-16">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        <div>
          <p className="text-sm font-medium text-accent uppercase tracking-wide">
            {personal.role}
          </p>

          <h1
            id="hero-title"
            className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-ink"
          >
            Hi, I&apos;m {personal.name}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {personal.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to={{ pathname: "/", hash: "#projects" }} className="btn btn-primary">
              View Projects
            </Link>
            <Link to={{ pathname: "/", hash: "#contact" }} className="btn btn-outline">
              Contact Me
            </Link>
            {isRealLink(personal.resume) && (
              <a href={personal.resume} download={personal.resumeFileName} className="btn btn-ghost px-3 text-sm">
                <LuDownload aria-hidden="true" className="h-4 w-4" /> Download Resume
              </a>
            )}
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>

        {/* Visual / Developer Info Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-card font-mono text-xs">
            <div className="flex items-center gap-2 pb-3.5 border-b border-line text-muted">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-[11px] text-muted">developer.json</span>
            </div>
            <pre className="mt-4 text-ink leading-relaxed font-mono text-xs sm:text-[13px] overflow-x-auto">
{`{
  "name": "${personal.name}",
  "role": "${personal.role}",
  "location": "${personal.location}",
  "stack": [
    "MongoDB",
    "Express.js",
    "React.js",
    "Node.js"
  ],
  "status": "Available for work"
}`}
            </pre>
            <div className="mt-5 pt-3.5 border-t border-line flex items-center justify-between text-[11px] text-muted">
              <span className="flex items-center gap-1.5 font-sans font-medium text-ink">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open to work & freelance
              </span>
              <span className="text-accent font-mono font-medium">MERN</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

