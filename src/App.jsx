import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import ContactFooter from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="w-full bg-obsidian text-ivory font-sans selection:bg-champagne selection:text-obsidian">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Projects />
        <Skills />
        <Experience />
        <ContactFooter />
      </main>
    </div>
  );
}

export default App;
