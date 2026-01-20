
import React, { useEffect, useState } from 'react';

export const Background: React.FC<{ progress: number }> = ({ progress }) => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMouse({ 
        x: (e.clientX / window.innerWidth - 0.5),
        y: (e.clientY / window.innerHeight - 0.5)
      });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden bg-studio-paper">
        {/* Soft Spectral Spills */}
        <div 
            className="absolute top-[-10%] left-[-10%] w-[100vw] h-[100vw] bg-studio-cyan/5 rounded-full blur-[200px]"
            style={{ 
                transform: `translate(${mouse.x * -100}px, ${mouse.y * -100}px)`,
            }}
        ></div>
        
        <div 
            className="absolute bottom-[-10%] right-[-10%] w-[100vw] h-[100vw] bg-studio-magenta/5 rounded-full blur-[200px]"
            style={{ 
                transform: `translate(${mouse.x * 100}px, ${mouse.y * 100}px)`,
            }}
        ></div>

        {/* Shadow Depth */}
        <div 
            className="absolute inset-0 bg-gradient-to-br from-transparent via-studio-gray/30 to-studio-gray/50 opacity-50"
        ></div>

        {/* Paper Margin Lines */}
        <div className="absolute left-[8%] top-0 bottom-0 w-px bg-studio-ink/5"></div>
        <div className="absolute right-[8%] top-0 bottom-0 w-px bg-studio-ink/5"></div>
    </div>
  );
};
