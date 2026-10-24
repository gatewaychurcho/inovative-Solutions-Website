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
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-slate-950/80" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 w-full">
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
          
          {/* Breadcrumbs with subtle dot separator */}
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-slate-400">
            <button 
              onClick={() => onNavigate('home')}
              className="hover:text-orange-400 transition-colors text-slate-400 uppercase text-[11px] font-mono"
            >
              Home
            </button>
            <span className="text-slate-600 font-mono">/</span>
            <span className="text-orange-400 capitalize text-[11px] font-mono">{currentPage}</span>
            {badge && (
              <>
                <span className="text-slate-700 hidden sm:inline font-mono">/</span>
                <span className="hidden sm:inline-block font-mono text-slate-400 text-[11px]">
                  [ {badge} ]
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
