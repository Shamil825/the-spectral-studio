
import React from 'react';
import { Send, Aperture, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="connect" className="py-32 px-12 md:px-[8%] bg-studio-paper relative overflow-hidden">
        {/* Spectral Flare */}
        <div className="absolute bottom-0 right-0 w-[50vw] h-[50vw] spectral-leak opacity-30 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
            <div>
                <div className="flex items-center gap-6 mb-12">
                    <Aperture size={24} className="text-studio-ink" />
                    <span className="font-mono text-[10px] font-bold text-studio-ink uppercase tracking-[0.5em]">LENS_ESTABLISHED</span>
                </div>
                <h2 className="font-serif italic text-7xl md:text-[10rem] leading-none text-studio-ink tracking-tighter mb-12">
                    Open a<br/>
                    Channel.
                </h2>
                <p className="font-sans text-xl text-studio-ink/40 max-w-sm mb-16 leading-relaxed font-light italic font-serif">
                    Encapsulating architectural visions into high-fidelity digital prisms.
                </p>
                <div className="space-y-8">
                    <a href="mailto:hello@aaron.studio" className="flex items-center gap-8 group">
                        <div className="w-16 h-16 glass-brick rounded-2xl flex items-center justify-center group-hover:bg-studio-ink group-hover:text-white transition-all">
                            <Mail size={24} />
                        </div>
                        <span className="font-serif italic text-3xl md:text-5xl text-studio-ink group-hover:text-studio-magenta transition-colors">hello@aaron.studio</span>
                    </a>
                </div>
            </div>

            <div className="glass-brick p-12 md:p-16 rounded-[40px]">
                <form className="space-y-12">
                    <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] font-bold text-studio-ink/40 uppercase tracking-widest">01 / Subject_Identifier</label>
                        <input type="text" className="w-full bg-transparent border-b border-studio-ink/10 py-6 font-serif italic text-3xl text-studio-ink focus:outline-none focus:border-studio-cyan transition-colors placeholder:text-studio-ink/5" placeholder="NAME_OR_COMPANY" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] font-bold text-studio-ink/40 uppercase tracking-widest">02 / Transmission_Frequency</label>
                        <input type="email" className="w-full bg-transparent border-b border-studio-ink/10 py-6 font-serif italic text-3xl text-studio-ink focus:outline-none focus:border-studio-magenta transition-colors placeholder:text-studio-ink/5" placeholder="EMAIL_ADDRESS" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-mono text-[9px] font-bold text-studio-ink/40 uppercase tracking-widest">03 / Project_Parameters</label>
                        <textarea rows={2} className="w-full bg-transparent border-b border-studio-ink/10 py-6 font-serif italic text-3xl text-studio-ink focus:outline-none focus:border-studio-yellow transition-colors resize-none placeholder:text-studio-ink/5" placeholder="MISSION_DETAILS"></textarea>
                    </div>
                    
                    <button className="w-full h-24 bg-studio-ink text-white font-mono font-black text-xl uppercase tracking-widest flex items-center justify-center gap-8 hover:bg-studio-cyan hover:text-studio-ink transition-all group shadow-2xl">
                        <span>Initiate_Refraction</span>
                        <Send size={24} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                    </button>
                </form>
            </div>
        </div>
    </section>
  );
};
