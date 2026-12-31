import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { PAGE_PATHS } from '../App';
import { SERVICES, formatWhatsAppUrl } from '../data/companyData';
import { Logo } from './Logo';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageType; label: string; hasDropdown?: boolean }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'services', label: 'SERVICES', hasDropdown: true },
    { id: 'portfolio', label: 'CLIENTS' },
    { id: 'packages', label: 'PACKAGES' },
    { id: 'quote', label: 'HIRE US' },
    { id: 'contact', label: 'CONTACT US' }
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: PageType,
    serviceId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(page, serviceId);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Utility Topbar */}
      <div className="bg-black border-b border-white/[0.08] text-xs py-2 px-5 sm:px-8 lg:px-12 xl:px-16 text-neutral-400">
        <div className="w-full max-w-[1680px] mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 text-[11px] sm:text-xs">
            <a
              href={formatWhatsAppUrl("Hello Innovative Solutions, I am inquiring about your services")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-[#FF932E] transition-colors text-neutral-300"
            >
              <Phone className="w-3.5 h-3.5 text-[#FF932E] shrink-0" />
              <span>0713 475 131 / 0771 445 642</span>
            </a>

            <a
              href="mailto:mrjuice017@gmail.com"
              className="hidden md:flex items-center gap-1.5 hover:text-[#FF932E] transition-colors text-neutral-300"
            >
              <Mail className="w-3.5 h-3.5 text-[#FF932E] shrink-0" />
              <span>mrjuice017@gmail.com</span>
            </a>

            <div className="hidden lg:flex items-center gap-1.5 text-neutral-400">
              <MapPin className="w-3.5 h-3.5 text-[#FF932E] shrink-0" />
              <span>Shop 3, Badhella Arcade Mall, Mutare • Online Worldwide</span>
            </div>
          </div>

          {/* Social Links (WhatsApp, Instagram, GitHub) & Zim Flag */}
          <div className="flex items-center gap-3.5 text-neutral-400">
            <a
              href={formatWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="Chat on WhatsApp: 0713 475 131"
              className="hover:text-[#FF932E] transition-colors flex items-center gap-1 text-[11px]"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.115.549 4.102 1.511 5.83l-1.605 5.865 6.035-1.583c1.669.914 3.578 1.43 5.609 1.43 6.627 0 12-5.373 12-12s-5.373-12-12-12z"/>
              </svg>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <a
              href="https://instagram.com/mr_juice7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @mr_juice7"
              title="Instagram @mr_juice7"
              className="hover:text-[#FF932E] transition-colors flex items-center gap-1 text-[11px]"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="hidden sm:inline">Instagram</span>
            </a>

            <a
              href="https://github.com/mrjuice01"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub @mrjuice01"
              title="GitHub @mrjuice01"
              className="hover:text-[#FF932E] transition-colors flex items-center gap-1 text-[11px]"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>

            <span className="text-sm cursor-default" title="Zimbabwe">
              🇿🇼
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? 'bg-black/95 backdrop-blur-md border-white/10 py-2.5'
            : 'bg-black/80 backdrop-blur-sm border-white/[0.05] py-3.5'
        }`}
      >
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-4">
          <Logo
            size="sm"
            className="shrink-0"
            onClick={() => {
              onNavigate('home');
              setMobileMenuOpen(false);
            }}
          />

          {/* Desktop Navigation — real multi-page links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              const href = PAGE_PATHS[item.id];

              if (item.hasDropdown) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <a
                      href={href}
                      onClick={(e) => handleLinkClick(e, 'services')}
                      className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-[11px] xl:text-xs font-display font-medium tracking-[0.12em] transition-colors whitespace-nowrap ${
                        isActive
                          ? 'text-[#FF932E]'
                          : 'text-neutral-200 hover:text-[#FF932E]'
                      }`}
                    >
                      <span className={isActive ? 'text-[#FF932E]' : 'text-neutral-600'}>•</span>
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3 h-3 transition-transform duration-200 ${
                          servicesDropdownOpen ? 'rotate-180 text-[#FF932E]' : ''
                        }`}
                      />
                    </a>

                    {/* Matte Charcoal Services Mega-Dropdown */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] pt-2 z-50">
                        <div className="bg-[#111111] border border-white/10 rounded-2xl shadow-2xl p-5 grid grid-cols-2 gap-2">
                          <div className="col-span-2 pb-3 mb-1 border-b border-white/[0.08] flex items-center justify-between text-xs">
                            <span className="font-display font-semibold text-[#FF932E] tracking-[0.15em] uppercase">
                              Our {SERVICES.length} Specialist Services
                            </span>
                            <span className="text-neutral-500 text-[11px]">Innovate • Solve • Grow</span>
                          </div>
                          {SERVICES.map((s) => (
                            <a
                              key={s.id}
                              href={`/services/${encodeURIComponent(s.id)}`}
                              onClick={(e) => handleLinkClick(e, 'services', s.id)}
                              className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/[0.05] transition-colors text-left group"
                            >
                              <span className="text-[11px] font-display font-semibold text-[#FF932E] pt-0.5 shrink-0">
                                {s.number}
                              </span>
                              <div>
                                <div className="text-xs font-semibold text-neutral-100 group-hover:text-[#FF932E] transition-colors">
                                  {s.title}
                                </div>
                                <p className="text-[11px] text-neutral-400 line-clamp-1 mt-0.5">
                                  {s.shortDesc}
                                </p>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center gap-1.5 px-2 xl:px-2.5 py-1.5 text-[11px] xl:text-xs font-display font-medium tracking-[0.12em] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#FF932E]'
                      : 'text-neutral-200 hover:text-[#FF932E]'
                  }`}
                >
                  <span className={isActive ? 'text-[#FF932E]' : 'text-neutral-600'}>•</span>
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Desktop Action Pills */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={PAGE_PATHS.portfolio}
              onClick={(e) => handleLinkClick(e, 'portfolio')}
              className="px-4 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-neutral-100 text-xs font-medium tracking-wide transition-colors border border-white/10 whitespace-nowrap"
            >
              Our Work
            </a>

            <a
              href={PAGE_PATHS.quote}
              onClick={(e) => handleLinkClick(e, 'quote')}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold tracking-wide transition-all whitespace-nowrap shadow-lg shadow-orange-950/30"
            >
              <span>Get a Quotation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile & Tablet Controls (< lg) */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={PAGE_PATHS.quote}
              onClick={(e) => handleLinkClick(e, 'quote')}
              className="px-3.5 py-1.5 rounded-full bg-brand-gradient text-white text-xs font-semibold flex items-center gap-1"
            >
              <span>Quotation</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-neutral-200 hover:text-white hover:bg-white/10 border border-white/10 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0a0a0a] border-t border-white/10 mt-2.5 px-4 pt-4 pb-6">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={PAGE_PATHS[item.id]}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-display font-medium tracking-[0.14em] text-left ${
                    currentPage === item.id
                      ? 'bg-[#FF932E]/10 text-[#FF932E]'
                      : 'text-neutral-200 hover:bg-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-[#FF932E]">•</span>
                    <span>{item.label}</span>
                  </div>
                  {item.hasDropdown && (
                    <span className="text-[10px] text-neutral-400 tracking-normal font-sans">
                      {SERVICES.length} Services
                    </span>
                  )}
                </a>
              ))}

              <div className="pt-4 mt-3 border-t border-white/10 flex gap-2.5">
                <a
                  href={PAGE_PATHS.portfolio}
                  onClick={(e) => handleLinkClick(e, 'portfolio')}
                  className="flex-1 py-2.5 rounded-full bg-white/[0.07] border border-white/10 text-white text-xs font-medium text-center"
                >
                  Our Work
                </a>
                <a
                  href={PAGE_PATHS.quote}
                  onClick={(e) => handleLinkClick(e, 'quote')}
                  className="flex-1 py-2.5 rounded-full bg-brand-gradient text-white text-xs font-semibold text-center"
                >
                  Get a Quotation
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
