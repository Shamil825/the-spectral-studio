
import React, { useState } from 'react';

const SkillStrip: React.FC<{
    title: string;
    skills: string[];
    color: string;
    index: number;
}> = ({ title, skills, color, index }) => {
    const [hovered, setHovered] = useState(false);
    return (
        <div 
            className="group relative flex flex-col md:flex-row items-center border-t border-studio-ink/5 py-16 px-12 transition-all duration-700 overflow-hidden"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Background Color Spill */}
            <div 
                className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000 -z-10 ${color}`}
            ></div>

            <div className="w-full md:w-1/4 mb-12 md:mb-0">
                <span className="font-mono text-[10px] text-studio-ink/30 font-bold block mb-4">NM_RANGE_0{index + 4}</span>
                <h3 className="font-serif italic text-5xl text-studio-ink group-hover:translate-x-4 transition-transform duration-500">
                    {title}
                </h3>
            </div>

            <div className="w-full md:w-3/4 flex flex-wrap gap-x-12 gap-y-6">
                {skills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-4 group/skill">
                        <div className={`w-2 h-2 rounded-full transition-all duration-500 ${hovered ? color : 'bg-studio-ink/10'}`}></div>
                        <span className="font-mono text-xs uppercase tracking-widest text-studio-ink/40 group-hover/skill:text-studio-ink transition-colors">
                            {skill}
                        </span>
                    </div>
                ))}
            </div>

            {/* Moving Light Leak on hover */}
            <div className={`absolute top-0 bottom-0 left-0 w-1 transition-all duration-1000 ${hovered ? `h-full ${color}` : 'h-0 bg-studio-ink'}`}></div>
        </div>
    );
};

export const Experiences: React.FC = () => {
  return (
    <section id="experiences" className="py-32 bg-studio-gray/30 relative">
        <div className="max-w-7xl mx-auto mb-24 px-12 md:px-[8%]">
            <h2 className="font-serif italic text-6xl md:text-9xl text-studio-ink leading-none tracking-tighter">
                Spectral<br/>
                Capacity.
            </h2>
        </div>

        <div className="border-b border-studio-ink/5">
            <SkillStrip 
                index={1}
                title="Optical UI"
                skills={["React / Next.js", "Shaders (GLSL)", "Framer Motion", "GSAP Dynamics"]}
                color="bg-studio-cyan"
            />
            <SkillStrip 
                index={2}
                title="Prism Logic"
                skills={["TypeScript", "Node.js Architecture", "PostgreSQL", "API Refraction"]}
                color="bg-studio-magenta"
            />
            <SkillStrip 
                index={3}
                title="Diffusion"
                skills={["Spatial Computing", "Three.js Physics", "Blender Renders", "UX Optics"]}
                color="bg-studio-yellow"
            />
        </div>
    </section>
  );
};
