import { Link } from "react-router-dom";
import { LuArrowLeft, LuShieldCheck, LuMail, LuLock } from "react-icons/lu";
import Seo from "../components/Seo";
import portfolioData from "../data/portfolioData";
import { getEmailHref } from "../utils/links";

export default function PrivacyPolicy() {
  const { personal } = portfolioData;

  return (
    <main className="pt-24 pb-16 sm:pt-28 sm:pb-20">
      <Seo
        title={`Privacy Policy - ${personal.name}`}
        description={`Privacy Policy for the personal developer portfolio of ${personal.name}.`}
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
            <LuShieldCheck className="h-3.5 w-3.5" /> Legal Information
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl text-ink">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted">
            Last updated: November 2026
          </p>
        </header>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-muted">
          <section>
            <h2 className="text-xl font-bold text-ink mb-3">1. Overview</h2>
            <p>
              This Privacy Policy explains how {personal.name} (&quot;I&quot;, &quot;me&quot;, or &quot;my&quot;) collects, uses, and safeguards information when you visit this personal portfolio website ({personal.email}). I respect your privacy and am committed to protecting any personal data you choose to share.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">2. Information I Collect</h2>
            <p className="mb-2">
              This website is a static-rendered portfolio with a simple contact form. I only collect information that you voluntarily provide through the contact form:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-ink">
              <li><strong>Name:</strong> To address you properly in follow-up communications.</li>
              <li><strong>Email address:</strong> To reply to your inquiry or project discussion.</li>
              <li><strong>Project type & message details:</strong> To understand your requirements and prepare an accurate response.</li>
            </ul>
            <p className="mt-3">
              I do not use third-party analytics trackers, tracking cookies, or advertising pixels on this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">3. How Your Information is Used</h2>
            <p>
              The information submitted through the contact form is used solely for:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-ink mt-2">
              <li>Responding directly to your project, freelance, or employment inquiry.</li>
              <li>Scheduling introductory meetings or technical discussions.</li>
            </ul>
            <p className="mt-3">
              Your personal information is never sold, rented, leased, or shared with third parties or data brokers under any circumstances.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">4. Data Handling &amp; Direct Communication</h2>
            <p>
              When you choose to reach out via the contact options, your message is sent directly through WhatsApp or your email provider to {personal.email}. This portfolio does not store your inquiries in a third-party tracking system or display submitted information publicly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">5. Your Data Rights</h2>
            <p>
              You have the right to request deletion or modification of any message or contact information you have previously submitted. To request data removal, simply email me directly at:
            </p>
            <div className="card mt-4 p-4 flex items-center gap-3">
              <LuMail className="h-5 w-5 text-accent" />
              <a href={getEmailHref(personal.email)} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-ink hover:text-accent font-semibold break-all">
                {personal.email}
              </a>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink mb-3">6. External Links</h2>
            <p>
              This portfolio contains links to external websites, including client websites, GitHub repositories, and LinkedIn. I am not responsible for the privacy practices or content of external third-party websites.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
