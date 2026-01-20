
import React, { useEffect, useState } from 'react';
import { Background } from './components/Background';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Landmarks } from './components/Landmarks';
import { Experiences } from './components/Experiences';
import { Contact } from './components/Contact';
import { Cursor } from './components/Cursor';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = winScroll / height;
      setScrollProgress(scrolled);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-studio-paper selection:bg-studio-ink selection:text-white">
      <Cursor />
      <Background progress={scrollProgress} />
      <Navigation />
      
      <main className="relative z-10 pt-20">
        <Hero scrollProgress={scrollProgress} />
        <Landmarks />
        <Experiences />
        <Contact />
      </main>

      <footer className="p-12 bg-studio-gray/50 border-t border-studio-ink/5 flex flex-col md:flex-row justify-between items-center font-mono text-[9px] uppercase tracking-[0.4em] text-studio-ink/40">
        <div className="flex gap-12">
            <span>AARON // SPECTRAL_STUDIO</span>
            <span>INDEX_REF: 2025_V11</span>
        </div>
        <div className="flex gap-12">
            <a href="#" className="hover:text-studio-ink transition-colors">PRISM_CORE</a>
            <a href="#" className="hover:text-studio-ink transition-colors">CHROMATIC_REPOS</a>
        </div>
        <span>CAPTURED_ON_PAPER_WHITE</span>
      </footer>
    </div>
  );
}

export default App;
