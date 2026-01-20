
import React, { useState, useEffect } from 'react';
import { Camera, Layers, Box, Aperture } from 'lucide-react';

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const items = [
    { label: 'Archive', icon: <Layers size={14} />, href: '#landmarks' },
    { label: 'Optics', icon: <Camera size={14} />, href: '#experiences' },
    { label: 'Contact', icon: <Aperture size={14} />, href: '#connect' }
  ];

  return (
    <nav className="fixed top-8 left-0 w-full z-[100] flex justify-center px-12 pointer-events-none">
        <div className={`
            glass-brick rounded-2xl flex items-center gap-4 p-2 pointer-events-auto transition-all duration-700
            ${scrolled ? 'px-8 shadow-xl scale-95 translate-y-2' : 'px-4'}
        `}>
            <div className="flex items-center gap-3 pr-6 border-r border-studio-ink/5">
                <div className="w-8 h-8 bg-studio-ink rounded-lg flex items-center justify-center text-white">
                    <Box size={18} />
                </div>
                <div className="hidden md:flex flex-col">
                    <span className="font-mono text-[9px] font-black uppercase tracking-widest text-studio-ink">A.Studio</span>
                    <span className="font-mono text-[7px] uppercase text-studio-ink/40">Spec_V11</span>
                </div>
            </div>

            <div className="flex items-center gap-1">
                {items.map((item) => (
                    <a 
                        key={item.label}
                        href={item.href}
                        className="group flex items-center gap-3 px-6 py-3 rounded-xl hover:bg-studio-ink hover:text-white transition-all duration-500"
                    >
                        <span className="group-hover:scale-110 transition-transform text-studio-ink/60 group-hover:text-white">{item.icon}</span>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest hidden md:block">{item.label}</span>
                    </a>
                ))}
            </div>
        </div>
    </nav>
  );
};
