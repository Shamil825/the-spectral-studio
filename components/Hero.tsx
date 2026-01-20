
import React from 'react';

export const Hero: React.FC<{ scrollProgress: number }> = ({ scrollProgress }) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center p-12 overflow-hidden">
        {/* Decorative Prism Text */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 flex items-center gap-8">
            <div className="h-px w-24 bg-studio-ink/10"></div>
            <span className="font-mono text-[10px] uppercase tracking-[0.8em] text-studio-ink/30">Refracting_Logic</span>
            <div className="h-px w-24 bg-studio-ink/10"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
            {/* The Glass "A" */}
            <div 
                className="relative mb-8 prism-rotate"
                style={{ transform: `rotate(${scrollProgress * 360}deg)` }}
            >
                <div className="font-serif italic text-[35vw] md:text-[25vw] leading-none text-studio-ink/5 select-none filter blur-[2px]">A</div>
                <div className="absolute inset-0 font-serif italic text-[35vw] md:text-[25vw] leading-none text-studio-ink relative z-10 tracking-tighter mix-blend-difference">
                    A
                </div>
            </div>

            <div className="max-w-3xl text-center">
                <h1 className="font-serif italic text-6xl md:text-9xl text-studio-ink leading-[0.8] mb-12 tracking-tighter">
                    Spectral<br/>
                    Engineering.
                </h1>
                
                <p className="font-sans font-light text-2xl md:text-4xl text-studio-ink/60 leading-tight mb-12 max-w-xl mx-auto">
                    Transforming digital <span className="italic font-serif text-studio-ink">architecture</span> into vibrant, high-fidelity systems.
                </p>

                <div className="flex justify-center gap-12 font-mono text-[9px] uppercase tracking-widest text-studio-ink/40">
                    <span className="flex items-center gap-2"><div className="w-1 h-1 bg-studio-cyan rounded-full"></div> Light_Capture</span>
                    <span className="flex items-center gap-2"><div className="w-1 h-1 bg-studio-magenta rounded-full"></div> Data_Refraction</span>
                    <span className="flex items-center gap-2"><div className="w-1 h-1 bg-studio-yellow rounded-full"></div> Chroma_Build</span>
                </div>
            </div>
        </div>

        {/* Vertical Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-6">
            <div className="w-px h-24 bg-gradient-to-b from-studio-ink/5 via-studio-ink/20 to-transparent"></div>
            <span className="font-mono text-[8px] uppercase tracking-[0.4em] text-studio-ink/20">Phase_Descent</span>
        </div>
    </section>
  );
};
