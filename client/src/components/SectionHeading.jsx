export default function SectionHeading({ eyebrow, title, subtitle, align = "left", id }) {
  return (
    <div className={`mb-10 sm:mb-12 max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-2.5">{eyebrow}</p>}
      <h2 id={id} className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 text-base leading-relaxed text-muted">{subtitle}</p>}
    </div>
  );
}
