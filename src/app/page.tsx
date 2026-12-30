import Hero from '../../components/Hero';
import TechMarquee from '../../components/TechMarquee';
import About from '../../components/About';
import Projects from '../../components/projects';
import Skills from '../../components/Skills';
import Stats from '../../components/Stats';
import Contact from '../../components/Contact';
import Newsletter from '../../components/Newsletter';
import ScrollToTop from '../../components/ScrollToTop';

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <TechMarquee />
      <About />
      <Projects />
      <Skills />
      <Stats />
      <Contact />
      <Newsletter />
      <ScrollToTop />
    </div>
  );
}
