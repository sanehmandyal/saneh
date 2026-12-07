import { Link } from "react-router-dom";
import { LuDownload } from "react-icons/lu";
import portfolioData from "../data/portfolioData";
import { isRealLink } from "../utils/links";
import SocialLinks from "../components/SocialLinks";

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="border-b border-line pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow">{personal.role}</p>

          <h1
            id="hero-title"
            className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
          >
            {personal.heroHeading}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {personal.bio}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link to={{ pathname: "/", hash: "#projects" }} className="btn btn-primary w-full sm:w-auto">
              View My Work
            </Link>
            <Link to={{ pathname: "/", hash: "#contact" }} className="btn btn-outline w-full sm:w-auto">
              Contact Me
            </Link>
            {isRealLink(personal.resume) && (
              <a
                href={personal.resume}
                download={personal.resumeFileName}
                className="btn btn-ghost w-full sm:w-auto"
              >
                <LuDownload aria-hidden="true" className="h-4 w-4" /> Download Resume
              </a>
            )}
          </div>

          <div className="mt-8">
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
