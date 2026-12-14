import { useCallback, useState } from 'react';
import BackgroundLayer from './components/BackgroundLayer';
import SectionNav from './components/SectionNav';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { useActiveSection } from './hooks/useActiveSection';
import { useParallax } from './hooks/useParallax';

const SECTION_IDS = ['home', 'about', 'experience', 'projects', 'contact'];

export default function App() {
  const [orbsVisible, setOrbsVisible] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);

  useParallax();

  const handleOrbsVisible = useCallback(() => {
    setOrbsVisible(true);
  }, []);

  return (
    <>
      <BackgroundLayer orbsVisible={orbsVisible} />
      <SectionNav activeSection={activeSection} />
      <main>
        <Hero onOrbsVisible={handleOrbsVisible} />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
