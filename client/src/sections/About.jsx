import portfolioData from "../data/portfolioData";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";

export default function About() {
  const { about, personal } = portfolioData;
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal className="relative order-2 lg:order-1">
          <div className="card overflow-hidden">
            <img
              src={personal.workspaceImage}
              alt={`${personal.name}'s workspace illustration`}
              loading="lazy"
              decoding="async"
              width="800"
              height="600"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <SectionHeading id="about-title" title={about.heading} />
          <div className="-mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          {about.list && (
            <ul className="mt-6 grid grid-cols-2 gap-2 text-sm text-ink font-medium">
              {about.list.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

