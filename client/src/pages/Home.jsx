import portfolioData from "../data/portfolioData";
import Seo from "../components/Seo";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Services from "../sections/Services";
import Process from "../sections/Process";
import Experience from "../sections/Experience";
import Contact from "../sections/Contact";

export default function Home() {
  const { site } = portfolioData;
  return (
    <>
      <Seo title={site.title} description={site.description} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Process />
      <Experience />
      <Contact />
    </>
  );
}

