import { LuMapPin, LuPhone, LuExternalLink } from "react-icons/lu";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import portfolioData from "../data/portfolioData";
import { isPlaceholder } from "../utils/links";
import Reveal from "../components/Reveal";
import SocialLinks from "../components/SocialLinks";
import ContactForm from "../components/ContactForm";

function Row({ icon: Icon, iconClass = "bg-accent/10 text-accent", label, value, href, action }) {
  const isExternal = href && href.startsWith("http");
  const content = (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-3 min-w-0">
        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${iconClass}`}>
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

  const cls = "flex items-center rounded-xl p-2.5 -m-2.5 transition border border-transparent hover:border-line hover:bg-surface/60";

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

  const mailHref = personal.mailHref || `mailto:${personal.email}`;
  const whatsappHref = personal.whatsapp || `https://wa.me/919805340997?text=Hi%20Saneh%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad relative overflow-x-clip">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-80 bg-gradient-to-t from-accent/10 to-transparent" />
      <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <Reveal>
            <h2 id="contact-title" className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">{contact.heading}</h2>
            <p className="mt-3 max-w-md text-base text-muted sm:text-lg">{contact.subheading}</p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10 space-y-4">
            {/* Direct Email (mailto) */}
            <Row
              icon={SiGmail}
              iconClass="bg-red-500/10 text-red-500"
              label="Email"
              value={personal.email}
              href={mailHref}
              action={<LuExternalLink className="h-3.5 w-3.5 text-muted ml-2" />}
            />

            {/* WhatsApp direct chat */}
            <Row
              icon={FaWhatsapp}
              iconClass="bg-emerald-500/10 text-emerald-500"
              label="WhatsApp"
              value="+91 9805340997"
              href={whatsappHref}
              action={
                <span className="ml-2 flex items-center gap-1 text-xs font-semibold text-emerald-500">
                  Chat <LuExternalLink className="h-3 w-3" />
                </span>
              }
            />

            {/* Direct Phone Call */}
            {personal.phone && (
              <Row
                icon={LuPhone}
                iconClass="bg-accent/10 text-accent"
                label="Phone Call"
                value={personal.phone}
                href={`tel:${personal.phone.replace(/\s/g, "")}`}
              />
            )}

            {/* GitHub */}
            <Row
              icon={FaGithub}
              iconClass="bg-surface text-ink border border-line"
              label="GitHub"
              value={social.github}
              href={social.github}
              action={<LuExternalLink className="h-3.5 w-3.5 text-muted ml-2" />}
            />

            {/* LinkedIn */}
            <Row
              icon={FaLinkedinIn}
              iconClass="bg-blue-500/10 text-blue-500"
              label="LinkedIn"
              value={social.linkedin}
              href={social.linkedin}
              action={<LuExternalLink className="h-3.5 w-3.5 text-muted ml-2" />}
            />

            {/* Location */}
            <Row
              icon={LuMapPin}
              iconClass="bg-amber-500/10 text-amber-500"
              label="Location"
              value={personal.location}
            />
          </Reveal>

          <Reveal delay={0.12} className="mt-8">
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
