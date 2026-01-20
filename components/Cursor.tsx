
import React, { useEffect, useState } from 'react';

export const Cursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      setIsHovering(
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') !== null || 
          target.closest('button') !== null ||
          target.classList.contains('cursor-pointer')
      );
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[99999]">
        {/* The Refraction Lens */}
        <div 
            className="fixed top-0 left-0 flex items-center justify-center transition-transform duration-100 ease-out"
            style={{ 
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
            }}
        >
            <div className={`
                relative glass-brick transition-all duration-700 rounded-full flex items-center justify-center
                ${isHovering ? 'w-32 h-32 scale-110' : 'w-10 h-10 scale-100'}
            `}>
                {/* Center Focal Point */}
                <div className={`w-px h-px bg-studio-ink transition-all ${isHovering ? 'scale-[20]' : 'scale-1'}`}></div>
                
                {/* RGB Split Indicators */}
                {isHovering && (
                    <>
                        <div className="absolute top-2 w-1 h-1 rounded-full bg-studio-magenta animate-pulse"></div>
                        <div className="absolute bottom-2 w-1 h-1 rounded-full bg-studio-cyan animate-pulse"></div>
                        <div className="absolute right-2 w-1 h-1 rounded-full bg-studio-yellow animate-pulse"></div>
                    </>
                )}
            </div>

            {/* Technical Metadata readout */}
            <div className={`absolute top-12 left-12 flex flex-col font-mono text-[7px] text-studio-ink/40 font-bold tracking-widest transition-opacity ${isHovering ? 'opacity-100' : 'opacity-0'}`}>
                <span>FOCAL_X: {Math.round(pos.x)}</span>
                <span>FOCAL_Y: {Math.round(pos.y)}</span>
                <span className="text-studio-magenta mt-1 uppercase">Refraction_Active</span>
            </div>
        </div>
    </div>
  );
};
