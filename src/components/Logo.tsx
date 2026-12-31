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
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const textSizes = {
    sm: 'text-[15px]',
    md: 'text-lg',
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
      className={`inline-flex items-center gap-3 select-none cursor-pointer group ${className}`}
    >
      {/* Clean circular agency monogram */}
      <div className={`relative ${iconSizes[size]} shrink-0 rounded-full bg-[#141414] border border-[#FF932E]/40 group-hover:border-[#FF932E] transition-colors flex items-center justify-center p-1.5`}>
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="isOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF9B3D" />
              <stop offset="100%" stopColor="#D4521E" />
            </linearGradient>
            <linearGradient id="isWhiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#D4D4D4" />
            </linearGradient>
          </defs>

          <rect x="7" y="10" width="5" height="20" rx="2.5" fill="url(#isWhiteGrad)" />
          <circle cx="9.5" cy="5.5" r="2.5" fill="#FF932E" />
          <path
            d="M17 11.5C17 10.1193 18.1193 9 19.5 9H31C32.1046 9 33 9.89543 33 11V14C33 15.1046 32.1046 16 31 16H23.5C22.1193 16 21 17.1193 21 18.5V19C21 20.3807 22.1193 21.5 23.5 21.5H30.5C31.8807 21.5 33 22.6193 33 24V29C33 30.1046 32.1046 31 31 31H19C17.8954 31 17 30.1046 17 29V26C17 24.8954 17.8954 24 19 24H27C28.1046 24 29 23.1046 29 22V21.5C29 20.3807 28.1046 19.5 27 19.5H20C18.3431 19.5 17 18.1569 17 16.5V11.5Z"
            fill="url(#isOrangeGrad)"
          />
        </svg>
      </div>

      {/* Editorial Wordmark */}
      <div className="flex flex-col leading-none">
        <div className={`font-display tracking-[0.06em] flex items-center gap-1.5 ${textSizes[size]}`}>
          <span className="text-white font-semibold group-hover:text-neutral-200 transition-colors">
            INNOVATIVE
          </span>
          <span className="text-[#FF932E] font-bold">
            SOLUTIONS
          </span>
        </div>
        {showSubtext && (
          <span className={`text-neutral-400 font-medium tracking-[0.22em] uppercase mt-1 ${subtextSizes[size]}`}>
            Web Marketing
          </span>
        )}
      </div>
    </div>
  );
};
