import { useState } from "react";
import { LuCircleCheck, LuSend } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa6";
import portfolioData from "../data/portfolioData";
import { API_URL, isPlaceholder } from "../utils/links";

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
  const [values, setValues] = useState({ name: "", email: "", projectType: "", message: "", website: "" });
  const [lastSent, setLastSent] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (errors[k]) setErrors((p) => ({ ...p, [k]: validate(next)[k] }));
  };

  const buildWhatsappHref = (data) => {
    const digits = (personal.phone || "+919805340997").replace(/\D/g, "");
    const text = `Hi Saneh, I'm ${data.name} (${data.email}).\nProject: ${data.projectType}\n\n${data.message}`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`cf-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerError("");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        throw new Error(data.message || "Something went wrong.");
      }
      setLastSent({
        name: values.name.trim(),
        email: values.email.trim(),
        projectType: values.projectType,
        message: values.message.trim(),
      });
      setStatus("success");
      setValues({ name: "", email: "", projectType: "", message: "", website: "" });
    } catch (err) {
      setServerError(err.message === "Failed to fetch" ? "Couldn't reach the server." : err.message);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="card grid place-items-center p-8 sm:p-10 text-center">
        <LuCircleCheck aria-hidden="true" className="h-12 w-12 text-accent" />
        <h3 className="mt-4 text-xl font-bold">Message sent</h3>
        <p className="mt-2 max-w-md text-sm text-muted">
          Thanks for reaching out - I&apos;ll get back to you soon.
        </p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center">
          {lastSent && (
            <a
              href={buildWhatsappHref(lastSent)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              <FaWhatsapp aria-hidden="true" className="h-4 w-4" /> Also send on WhatsApp
            </a>
          )}
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setStatus("idle");
              setLastSent(null);
            }}
          >
            Send another message
          </button>
        </div>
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

      {/* Honeypot - hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </label>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
        >
          {serverError}{" "}
          {!isPlaceholder(personal.email) && (
            <>
              You can reach me directly via{" "}
              <a
                className="underline font-medium"
                href={personal.gmailUrl || `mailto:${personal.email}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Gmail ({personal.email})
              </a>
              {personal.whatsapp && (
                <>
                  {" "}or on{" "}
                  <a
                    className="underline font-medium"
                    href={personal.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </>
              )}
              {personal.phone && (
                <>
                  {" "}or call{" "}
                  <a className="underline font-medium" href={`tel:${personal.phone.replace(/\s/g, "")}`}>
                    {personal.phone}
                  </a>
                </>
              )}
              .
            </>
          )}
        </p>
      )}

      <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
        {status === "sending" ? (
          "Sending..."
        ) : (
          <>
            Send Message <LuSend aria-hidden="true" className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
