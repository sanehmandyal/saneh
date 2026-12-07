import portfolioData from "../data/portfolioData";
import Seo from "../components/Seo";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Services from "../sections/Services";
import Projects from "../sections/Projects";
import Skills from "../sections/Skills";
import Contact from "../sections/Contact";

export default function Home() {
  const { site } = portfolioData;
  return (
    <main>
      <Seo title={site.title} description={site.description} />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
