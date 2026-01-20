
import React from 'react';
import { ArrowUpRight, Search } from 'lucide-react';

const Brick: React.FC<{
    title: string;
    category: string;
    image: string;
    index: number;
}> = ({ title, category, image, index }) => (
    <div className="group relative w-full lg:w-[48%] mb-24 overflow-hidden rounded-3xl transition-all duration-700 hover:-translate-y-4">
        {/* Glass Brick Container */}
        <div className="glass-brick aspect-[16/10] relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1">
                <img 
                    src={image} 
                    alt={title} 
                    className="w-full h-full object-cover grayscale brightness-110 opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000"
                />
            </div>
            
            {/* Spectral Overlays */}
            <div className="absolute inset-0 bg-gradient-to-br from-studio-cyan/10 via-transparent to-studio-magenta/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            
            {/* Center Focus Icon */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700">
                <div className="w-20 h-20 glass-brick rounded-full flex items-center justify-center text-studio-ink scale-75 group-hover:scale-100 transition-transform">
                    <Search size={32} />
                </div>
            </div>
        </div>

        {/* Description Spread */}
        <div className="mt-8 flex justify-between items-start px-4">
            <div>
                <div className="flex items-center gap-4 mb-3">
                    <span className="font-mono text-[9px] text-studio-ink/30 font-bold uppercase tracking-widest">
                        PHASE_0{index + 1}
                    </span>
                    <div className="w-8 h-px bg-studio-ink/10"></div>
                </div>
                <h3 className="font-serif italic text-5xl md:text-6xl text-studio-ink tracking-tighter">
                    {title}
                </h3>
            </div>
            <div className="text-right">
                <p className="font-mono text-[9px] uppercase tracking-widest text-studio-ink/40 mb-2">Subject</p>
                <p className="font-sans text-sm font-medium text-studio-ink/60 italic font-serif">
                    {category}
                </p>
                <button className="mt-6 flex items-center gap-2 font-mono text-[9px] font-black uppercase tracking-widest text-studio-ink hover:text-studio-cyan transition-colors ml-auto">
                    Details <ArrowUpRight size={14} />
                </button>
            </div>
        </div>
    </div>
);

export const Landmarks: React.FC = () => {
    const samples = [
        { title: "Chroma", category: "Color Physics Engine", image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=1200" },
        { title: "Prism", category: "Reactive Optics UX", image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200" },
        { title: "Diffuse", category: "Ambient Intelligence", image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200" },
        { title: "Specra", category: "High-Fidelity Arch", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200" }
    ];

    return (
        <section id="landmarks" className="py-32 px-12 md:px-[8%]">
            <div className="max-w-7xl mx-auto mb-32">
                <div className="flex items-center gap-8 mb-8">
                    <span className="font-mono text-[10px] text-studio-ink/40 font-bold uppercase tracking-[0.5em]">ARCHIVE_STUDY</span>
                    <div className="h-px flex-grow bg-studio-ink/5"></div>
                </div>
                <h2 className="font-serif italic text-7xl md:text-[12rem] leading-[0.8] text-studio-ink tracking-tighter">
                    Glass-Brick<br/>
                    Encasing.
                </h2>
            </div>

            <div className="flex flex-wrap justify-between items-start">
                {samples.map((s, i) => (
                    <Brick key={i} {...s} index={i} />
                ))}
            </div>
        </section>
    );
};
