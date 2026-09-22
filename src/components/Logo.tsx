import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtext?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtext = true,
  className = '',
  onClick
}) => {
  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base sm:text-lg',
    lg: 'text-xl sm:text-2xl'
  };

  const subtextSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-xs'
  };

  return (
    <div 
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 select-none cursor-pointer group ${className}`}
    >
      {/* Precision Geometric Logo Icon */}
      <div className={`relative ${iconSizes[size]} shrink-0 flex items-center justify-center`}>
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-600 to-amber-500 rounded-xl blur-[5px] opacity-40 group-hover:opacity-75 transition-opacity" />
        
        {/* Core Vector Badge */}
        <div className="relative w-full h-full rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-orange-500/40 group-hover:border-orange-500 transition-colors flex items-center justify-center p-1.5 shadow-lg shadow-orange-950/30 overflow-hidden">
          {/* Decorative Corner Grid lines */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#f9731610_1px,transparent_1px),linear-gradient(to_bottom,#f9731610_1px,transparent_1px)] bg-[size:6px_6px] pointer-events-none" />
          
          <svg 
            viewBox="0 0 40 40" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full relative z-10"
          >
            <defs>
              <linearGradient id="isOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#ea580c" />
              </linearGradient>
              <linearGradient id="isWhiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#cbd5e1" />
              </linearGradient>
            </defs>
            
            {/* Dynamic Interlocking "I" and "S" Tech Monogram */}
            {/* "I" Pillar with digital pulse head */}
            <rect x="7" y="10" width="5" height="20" rx="2.5" fill="url(#isWhiteGrad)" />
            <circle cx="9.5" cy="5" r="2.5" fill="#f97316" />
            
            {/* "S" Geometric Sweep with tech angles */}
            <path 
              d="M17 11.5C17 10.1193 18.1193 9 19.5 9H31C32.1046 9 33 9.89543 33 11V14C33 15.1046 32.1046 16 31 16H23.5C22.1193 16 21 17.1193 21 18.5V19C21 20.3807 22.1193 21.5 23.5 21.5H30.5C31.8807 21.5 33 22.6193 33 24V29C33 30.1046 32.1046 31 31 31H19C17.8954 31 17 30.1046 17 29V26C17 24.8954 17.8954 24 19 24H27C28.1046 24 29 23.1046 29 22V21.5C29 20.3807 28.1046 19.5 27 19.5H20C18.3431 19.5 17 18.1569 17 16.5V11.5Z" 
              fill="url(#isOrangeGrad)" 
            />
            
            {/* Subtle connectivity spark node */}
            <circle cx="33" cy="11" r="1.5" fill="#ffffff" />
            <circle cx="17" cy="29" r="1.5" fill="#ffffff" />
          </svg>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col leading-none">
        <div className={`font-black tracking-tight flex items-center gap-1.5 ${textSizes[size]}`}>
          <span className="text-white tracking-wider font-extrabold group-hover:text-slate-100 transition-colors">
            INNOVATIVE
          </span>
          <span className="text-orange-500 font-black tracking-wide">
            SOLUTIONS
          </span>
        </div>
        {showSubtext && (
          <span className={`text-slate-400 font-medium tracking-widest uppercase mt-0.5 ${subtextSizes[size]}`}>
            Web Marketing
          </span>
        )}
      </div>
    </div>
  );
};
