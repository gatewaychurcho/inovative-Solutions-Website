import React from 'react';
import { PageType } from '../types';

interface PageHeaderBannerProps {
  title: string;
  highlightedWord?: string;
  subtitle: string;
  badge?: string;
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export const PageHeaderBanner: React.FC<PageHeaderBannerProps> = ({
  title,
  highlightedWord,
  subtitle,
  badge = 'Innovative Solutions',
  currentPage,
  onNavigate
}) => {
  return (
    <div className="relative w-full overflow-hidden bg-slate-950 border-b border-slate-800/80 min-h-[220px] sm:min-h-[260px] flex items-center">
      {/* Background Video Layer - Official Zimbabwe Office Designers Video */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover opacity-55 filter brightness-95 contrast-110"
        >
          <source 
            src="/videos/web-designers-working-in-zimbabwe-office.mp4" 
            type="video/mp4" 
          />
        </video>

        {/* Cinematic Gradient Overlays for High Contrast Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-slate-950/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/70" />
        {/* Subtle orange ambient glow */}
        <div className="absolute -top-24 left-1/4 w-96 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 w-full">
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
          
          {/* Breadcrumbs with subtle dot separator */}
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-slate-400">
            <button 
              onClick={() => onNavigate('home')}
              className="hover:text-orange-400 transition-colors text-slate-400"
            >
              Home
            </button>
            <span className="text-orange-500 font-bold">•</span>
            <span className="text-orange-400 capitalize">{currentPage}</span>
            {badge && (
              <>
                <span className="text-slate-600 hidden sm:inline">•</span>
                <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-orange-500/15 border border-orange-500/25 text-orange-400 text-[10px] font-bold">
                  {badge}
                </span>
              </>
            )}
          </div>

          {/* Heading */}
          <h1 className="text-2xl sm:text-4xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {title}{' '}
            {highlightedWord && (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">
                {highlightedWord}
              </span>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-normal leading-relaxed">
            {subtitle}
          </p>

        </div>
      </div>
    </div>
  );
};
