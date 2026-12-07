import { useState } from "react";
import { LuCircleCheck, LuMail, LuPhone } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import portfolioData from "../data/portfolioData";
import { getEmailHref } from "../utils/links";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!v.projectType) e.projectType = "Please choose a project type.";
  if (v.message.trim().length < 10) e.message = "Please write a message of at least 10 characters.";
  if (v.message.length > 2000) e.message = "Message is too long (max 2000 characters).";
  return e;
};

const field =
  "w-full rounded-md border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export default function ContactForm() {
  const { contact, personal } = portfolioData;
  const [values, setValues] = useState({ name: "", email: "", projectType: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sentInfo, setSentInfo] = useState(null);

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (errors[k]) setErrors((p) => ({ ...p, [k]: validate(next)[k] }));
  };

  const buildMessageBody = (data) =>
    [
      `Hi Saneh,`,
      ``,
      `Name: ${data.name.trim()}`,
      `Email: ${data.email.trim()}`,
      `Project Type: ${data.projectType}`,
      ``,
      `Message:`,
      data.message.trim(),
    ].join("\n");

  const getWhatsappUrl = (data) => {
    const digits = (personal.phone || "+919805340997").replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(buildMessageBody(data))}`;
  };

  const getMailUrl = (data) =>
    getEmailHref(
      personal.email,
      `Project Inquiry: ${data.projectType} - ${data.name.trim()}`,
      buildMessageBody(data)
    );

  const handleDirectSend = (channel) => {
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`cf-${Object.keys(errs)[0]}`)?.focus();
      return;
    }

    const payload = { ...values };
    const targetUrl = channel === "whatsapp" ? getWhatsappUrl(payload) : getMailUrl(payload);
    window.open(targetUrl, "_blank", "noopener,noreferrer");

    setSentInfo({ ...payload, channel });
    setValues({ name: "", email: "", projectType: "", message: "" });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    handleDirectSend("whatsapp");
  };

  if (sentInfo) {
    return (
      <div role="status" className="card grid place-items-center p-8 sm:p-10 text-center">
        <LuCircleCheck aria-hidden="true" className="h-12 w-12 text-accent" />
        <h3 className="mt-4 text-xl font-bold text-ink">
          Opened in {sentInfo.channel === "whatsapp" ? "WhatsApp" : "Email"}
        </h3>
        <p className="mt-2 max-w-md text-sm text-muted">
          Your message has been pre-filled so it reaches my phone and inbox directly. If the window did not open, use one of the direct links below:
        </p>

        <div className="mt-6 flex flex-col gap-2.5 w-full sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center">
          <a
            href={getWhatsappUrl(sentInfo)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
          >
            <FaWhatsapp aria-hidden="true" className="h-4 w-4" /> Open WhatsApp
          </a>
          <a
            href={getMailUrl(sentInfo)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
          >
            <LuMail aria-hidden="true" className="h-4 w-4" /> Open Email
          </a>
          {personal.phone && (
            <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="btn btn-outline btn-sm">
              <LuPhone aria-hidden="true" className="h-4 w-4" /> Call {personal.phone}
            </a>
          )}
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm mt-5"
          onClick={() => setSentInfo(null)}
        >
          Write another message
        </button>
      </div>
    );
  }

  const err = (k) =>
    errors[k] && (
      <p id={`cf-${k}-err`} role="alert" className="mt-1.5 text-xs text-red-500">
        {errors[k]}
      </p>
    );
  const aria = (k) => ({
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `cf-${k}-err` : undefined,
  });
  const border = (k) => (errors[k] ? "border-red-500/70" : "border-line");

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-5 sm:p-7" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            id="cf-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={set("name")}
            placeholder="Your name"
            className={`${field} ${border("name")}`}
            {...aria("name")}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set("email")}
            placeholder="you@company.com"
            className={`${field} ${border("email")}`}
            {...aria("email")}
          />
          {err("email")}
        </div>
      </div>

      <div>
        <label htmlFor="cf-projectType" className="mb-1.5 block text-sm font-medium">
          Project Type
        </label>
        <select
          id="cf-projectType"
          name="projectType"
          value={values.projectType}
          onChange={set("projectType")}
          className={`${field} ${border("projectType")}`}
          {...aria("projectType")}
        >
          <option value="">Select a project type...</option>
          {contact.projectTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {err("projectType")}
      </div>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={set("message")}
          placeholder="Tell me about your project..."
          className={`${field} resize-y ${border("message")}`}
          {...aria("message")}
        />
        {err("message")}
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          <FaWhatsapp aria-hidden="true" className="h-4 w-4" /> Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={() => handleDirectSend("email")}
          className="btn btn-outline w-full sm:w-auto"
        >
          <LuMail aria-hidden="true" className="h-4 w-4" /> Send via Email
        </button>
      </div>
    </form>
  );
}
