import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { SkillsMarquee } from './components/SkillsMarquee';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { EducationLanguages } from './components/EducationLanguages';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('.reveal-section');
      sections.forEach((section) => {
        gsap.from(section, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            once: true,
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <div className="reveal-section"><About /></div>
        <div className="reveal-section"><SkillsMarquee /></div>
        <div className="reveal-section"><Projects /></div>
        <div className="reveal-section"><Services /></div>
        <div className="reveal-section"><EducationLanguages /></div>
        <div className="reveal-section"><Contact /></div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
