import { LuMapPin, LuPhone, LuExternalLink } from "react-icons/lu";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import portfolioData from "../data/portfolioData";
import { getEmailHref, isPlaceholder } from "../utils/links";
import SocialLinks from "../components/SocialLinks";
import ContactForm from "../components/ContactForm";

function Row({ icon: Icon, iconClass = "bg-accent/10 text-accent", label, value, href, action }) {
  const isExternal = href && href.startsWith("http");
  const content = (
    <div className="flex w-full items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-md ${iconClass}`}>
          <Icon aria-hidden="true" className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-xs text-muted">{label}</span>
          <span className="block truncate text-sm font-medium text-ink">{value}</span>
        </span>
      </div>
      {action}
    </div>
  );

  const cls =
    "flex items-center rounded-lg border border-line bg-surface px-3.5 py-2.5 transition-colors hover:border-accent/60";

  return href && !isPlaceholder(href) ? (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={cls}
    >
      {content}
    </a>
  ) : (
    <div className={cls}>{content}</div>
  );
}

export default function Contact() {
  const { contact, personal, social } = portfolioData;

  const emailHref = getEmailHref(personal.email);
  const whatsappHref =
    personal.whatsapp ||
    "https://wa.me/919805340997?text=Hi%20Saneh%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!";

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 min-w-0">
          <h2 id="contact-title" className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            {contact.heading}
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted">{contact.subheading}</p>
          {contact.note && (
            <p className="mt-2 max-w-md text-base leading-relaxed text-muted">{contact.note}</p>
          )}

          <div className="mt-8 space-y-3">
            <Row
              icon={FaWhatsapp}
              iconClass="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              label="WhatsApp"
              value="+91 9805340997"
              href={whatsappHref}
              action={
                <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Message <LuExternalLink aria-hidden="true" className="h-3 w-3" />
                </span>
              }
            />

            {personal.phone && (
              <Row
                icon={LuPhone}
                iconClass="bg-accent/10 text-accent"
                label="Phone Call"
                value={personal.phone}
                href={`tel:${personal.phone.replace(/\s/g, "")}`}
              />
            )}

            <Row
              icon={SiGmail}
              iconClass="bg-red-500/10 text-red-600 dark:text-red-400"
              label="Email"
              value={personal.email}
              href={emailHref}
              action={<LuExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-muted" />}
            />

            <Row
              icon={FaGithub}
              iconClass="bg-bg text-ink border border-line"
              label="GitHub"
              value="github.com/sanehmandyal"
              href={social.github}
              action={<LuExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-muted" />}
            />

            <Row
              icon={FaLinkedinIn}
              iconClass="bg-sky-500/10 text-sky-600 dark:text-sky-400"
              label="LinkedIn"
              value="Saneh Mandyal"
              href={social.linkedin}
              action={<LuExternalLink aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-muted" />}
            />

            <Row
              icon={LuMapPin}
              iconClass="bg-amber-500/10 text-amber-600 dark:text-amber-400"
              label="Location"
              value={personal.location}
            />
          </div>

          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <div className="lg:col-span-7 min-w-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
