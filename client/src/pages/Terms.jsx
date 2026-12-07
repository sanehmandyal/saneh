import { Link } from "react-router-dom";
import { LuArrowLeft, LuFileText, LuMail } from "react-icons/lu";
import Seo from "../components/Seo";
import portfolioData from "../data/portfolioData";
import { getEmailHref } from "../utils/links";

export default function Terms() {
  const { personal } = portfolioData;

  return (
    <main className="pt-24 pb-16 sm:pt-28 sm:pb-20">
      <Seo
        title={`Terms and Conditions - ${personal.name}`}
        description={`Terms and Conditions of use for the personal developer portfolio of ${personal.name}.`}
      />
      <div className="container-x max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-accent mb-8"
        >
          <LuArrowLeft aria-hidden="true" className="h-4 w-4" /> Back to Home
        </Link>

        <header className="border-b border-line pb-6">
          <p className="eyebrow flex items-center gap-1.5">
            <LuFileText className="h-3.5 w-3.5" /> Legal Information
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl text-ink">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last updated: November 2026
          </p>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-muted">
          <section>
            <h2 className="text-xl font-bold text-ink mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing and using this portfolio website, you agree to comply with and be bound by these Terms and Conditions. If you do not agree with any part of these terms, please discontinue using this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">2. Intellectual Property</h2>
            <p>
              Unless otherwise noted, the text, layout, graphic styling, and case study descriptions on this website are the personal work and intellectual property of {personal.name}.
            </p>
            <p className="mt-2">
              Open-source project code repositories linked from this site (such as on GitHub) are subject to their respective open-source licenses (e.g., MIT License) as published in each repository. Client branding and logos displayed in portfolio showcases belong to their respective registered owners.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">3. Permitted Use</h2>
            <p>
              You are welcome to browse this portfolio, review project case studies, and use the contact mechanisms to discuss potential freelance projects, consulting engagements, or full-time employment opportunities. You may not scrape, mirror, or republish the design or text content of this website without prior permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">4. Disclaimer of Warranties</h2>
            <p>
              This website and all information provided herein are offered on an &quot;as is&quot; and &quot;as available&quot; basis for informational and portfolio presentation purposes. While I strive to keep project details accurate and up to date, I make no warranties regarding completeness or suitability for any specific commercial application.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">5. Contact Information</h2>
            <p>
              If you have any questions or inquiries regarding these Terms and Conditions, please contact me directly:
            </p>
            <div className="card mt-4 p-4 flex items-center gap-3">
              <LuMail className="h-5 w-5 text-accent" />
              <a href={getEmailHref(personal.email)} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-ink hover:text-accent font-semibold break-all">
                {personal.email}
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
