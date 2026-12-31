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
    <div className="relative w-full overflow-hidden bg-black border-b border-white/10 min-h-[260px] sm:min-h-[300px] flex items-center">
      {/* Background Video Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover opacity-35 filter brightness-90 contrast-110"
        >
          <source
            src="/videos/web-designers-working-in-zimbabwe-office.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-14 sm:py-16">
        <div className="flex flex-col items-start text-left space-y-4 max-w-3xl">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2.5 text-xs tracking-[0.18em] uppercase font-display">
            <button
              onClick={() => onNavigate('home')}
              className="hover:text-[#FF932E] transition-colors text-neutral-400 cursor-pointer"
            >
              Home
            </button>
            <span className="text-neutral-600">/</span>
            <span className="text-[#FF932E]">{currentPage}</span>
            {badge && (
              <>
                <span className="text-neutral-700 hidden sm:inline">•</span>
                <span className="hidden sm:inline text-neutral-400">{badge}</span>
              </>
            )}
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl font-display font-semibold text-white tracking-tight leading-[1.12]">
            {title}{' '}
            {highlightedWord && (
              <span className="text-brand-gradient">{highlightedWord}</span>
            )}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};
