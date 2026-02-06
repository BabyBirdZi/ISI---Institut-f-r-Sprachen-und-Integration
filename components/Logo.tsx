
import React from 'react';

/**
 * High-fidelity SVG recreation of the ISI brand symbol.
 * Features the central orange figure, two purple figures, and the purple bowl shape.
 */
export const LogoIcon: React.FC<{ size?: string }> = ({ size = "h-16" }) => (
  <svg viewBox="0 0 200 160" className={`${size} w-auto`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    {/* Purple Bowl Shape */}
    <path 
      d="M30 85 C30 145, 170 145, 170 85" 
      stroke="#7B4C8D" 
      strokeWidth="7" 
      fill="none" 
      strokeLinecap="round"
    />
    
    {/* Left Purple Figure */}
    <circle cx="55" cy="75" r="8" fill="#7B4C8D" />
    <path 
      d="M35 95 Q55 85 75 95" 
      stroke="#7B4C8D" 
      strokeWidth="6" 
      strokeLinecap="round" 
      fill="none" 
    />

    {/* Right Purple Figure */}
    <circle cx="145" cy="75" r="8" fill="#7B4C8D" />
    <path 
      d="M125 95 Q145 85 165 95" 
      stroke="#7B4C8D" 
      strokeWidth="6" 
      strokeLinecap="round" 
      fill="none" 
    />
    
    {/* Center Orange Figure */}
    <circle cx="100" cy="55" r="11" fill="#E8833A" />
    <path 
      d="M75 90 Q100 65 125 90" 
      stroke="#E8833A" 
      strokeWidth="7" 
      strokeLinecap="round" 
      fill="none" 
    />
    <path 
      d="M100 70 L100 135" 
      stroke="#E8833A" 
      strokeWidth="7" 
      strokeLinecap="round" 
    />
  </svg>
);

/**
 * Main Logo component used in headers. 
 * Combines "ISI" text and the icon horizontally.
 */
const Logo: React.FC<{ className?: string }> = ({ className = "h-16" }) => {
  return (
    <div className={`flex items-center gap-4 ${className} select-none`}>
      <span 
        className="text-6xl font-bold tracking-tighter leading-none" 
        style={{ color: '#E8833A', fontFamily: 'Inter, sans-serif' }}
      >
        ISI
      </span>
      <LogoIcon size="h-12 md:h-16" />
    </div>
  );
};

/**
 * Expanded Logo component with the sub-text, used in the about section or hero.
 */
export const LogoWithFullText: React.FC = () => {
    return (
        <div className="flex flex-col items-center md:items-start group transition-all duration-300">
             <div className="flex items-center gap-5 mb-4">
                <span 
                  className="text-7xl md:text-9xl font-bold tracking-tighter leading-none" 
                  style={{ color: '#E8833A' }}
                >
                  ISI
                </span>
                <LogoIcon size="h-20 md:h-28" />
             </div>
             <div className="text-center md:text-left">
                <p 
                  className="font-medium text-2xl md:text-3xl leading-snug uppercase tracking-tight"
                  style={{ color: '#7B4C8D' }}
                >
                    Institution für Sprache<br/>
                    und Integration GmbH
                </p>
             </div>
        </div>
    )
}

export default Logo;
