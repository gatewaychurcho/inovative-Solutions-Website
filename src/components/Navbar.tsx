import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { COMPANY_INFO, SERVICES, formatWhatsAppUrl } from '../data/companyData';
import { Logo } from './Logo';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight, 
  Sparkles,
  CheckCircle2,
  FileText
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
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Exact matching nav items with the screenshot
  const navItems: { id: PageType; label: string; hasDropdown?: boolean }[] = [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'services', label: 'SERVICES', hasDropdown: true },
    { id: 'portfolio', label: 'CLIENTS' },
    { id: 'packages', label: 'PACKAGES' },
    { id: 'quote', label: 'HIRE US' },
    { id: 'contact', label: 'CONTACT US' }
  ];

  const handleNavClick = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceSelect = (serviceId: string) => {
    onNavigate('services', serviceId);
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      
      {/* Top Contact & Social Bar - Matching Screenshot 1 & 2 */}
      <div className="bg-[#000000] border-b border-white/10 text-xs py-1.5 px-4 text-slate-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Left contact info */}
          <div className="flex items-center gap-4 sm:gap-6 text-[11px] sm:text-xs">
            <a 
              href={formatWhatsAppUrl("Hello Innovative Solutions, I am inquiring about your services")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-orange-400 transition-colors text-slate-300"
            >
              <Phone className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span>0780 699 988 / 0771 445 642 (Call/WhatsApp)</span>
            </a>

            <a 
              href="mailto:mrjuice017@gmail.com"
              className="hidden md:flex items-center gap-1.5 hover:text-orange-400 transition-colors text-slate-300"
            >
              <Mail className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span>mrjuice017@gmail.com</span>
            </a>

            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
              <span>Shop 3, Badhella Arcade Mall, Mutare • Online Worldwide</span>
            </div>
          </div>

          {/* Right Social Media Links (GitHub, WhatsApp, Instagram ONLY as specified) & Zimbabwe Flag */}
          <div className="flex items-center gap-3 text-slate-400">
            {/* WhatsApp */}
            <a 
              href={formatWhatsAppUrl()} 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="WhatsApp"
              title="Chat on WhatsApp: 0780 699 988"
              className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-[11px]"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.115.549 4.102 1.511 5.83l-1.605 5.865 6.035-1.583c1.669.914 3.578 1.43 5.609 1.43 6.627 0 12-5.373 12-12s-5.373-12-12-12z"/>
              </svg>
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            {/* Instagram */}
            <a 
              href="https://instagram.com/mr_juice7" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Instagram @mr_juice7"
              title="Instagram @mr_juice7"
              className="hover:text-pink-400 transition-colors flex items-center gap-1 text-[11px]"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              <span className="hidden sm:inline">Instagram</span>
            </a>

            {/* GitHub */}
            <a 
              href="https://github.com/mrjuice01" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="GitHub @mrjuice01"
              title="GitHub @mrjuice01"
              className="hover:text-white transition-colors flex items-center gap-1 text-[11px]"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>

            {/* Zimbabwe Flag Icon */}
            <span className="text-sm cursor-default" title="Zimbabwe Proud">
              🇿🇼
            </span>
          </div>

        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`w-full transition-all duration-200 border-b ${
        scrolled 
          ? 'bg-black/95 backdrop-blur-md border-white/10 shadow-2xl py-2' 
          : 'bg-black/90 backdrop-blur-sm border-white/5 py-2.5 sm:py-3'
      }`}>
        <div className="max-w-7xl mx-auto px-3 sm:px-5 flex items-center justify-between gap-2 lg:gap-3 flex-nowrap">
          
          {/* Authentic Logo - sleek & space-saving */}
          <Logo 
            size="sm"
            className="shrink-0"
            onClick={() => handleNavClick('home')} 
          />

          {/* Desktop Nav Items with Leading Dots matching Screenshots */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 flex-nowrap shrink-0">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              
              if (item.hasDropdown) {
                return (
                  <div 
                    key={item.id} 
                    className="relative shrink-0"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleNavClick('services')}
                      className={`flex items-center gap-1 px-2 xl:px-2.5 py-1 text-[11px] xl:text-xs font-semibold tracking-wider transition-colors whitespace-nowrap ${
                        isActive 
                          ? 'text-[#ea580c]' 
                          : 'text-white hover:text-[#ea580c]'
                      }`}
                    >
                      <span className="text-slate-500">•</span>
                      <span>{item.label}</span>
                      <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-orange-500' : ''}`} />
                    </button>

                    {/* Services Dropdown */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-[560px] max-h-[85vh] overflow-y-auto mt-1 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-4 grid grid-cols-2 gap-2 animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                        <div className="col-span-2 pb-2 mb-1 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
                          <span className="font-semibold text-orange-400 tracking-wider uppercase">Our {SERVICES.length} Core Services</span>
                          <span>Innovate • Solve • Grow</span>
                        </div>
                        {SERVICES.map((s) => (
                          <button
                            key={s.id}
                            onClick={() => handleServiceSelect(s.id)}
                            className="flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-800 transition-colors text-left group"
                          >
                            <span className="text-xs font-mono font-bold text-orange-400 bg-orange-500/10 w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                              {s.number}
                            </span>
                            <div>
                              <div className="text-xs font-semibold text-slate-200 group-hover:text-orange-400 transition-colors">
                                {s.title}
                              </div>
                              <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                                {s.shortDesc}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1 px-2 xl:px-2.5 py-1 text-[11px] xl:text-xs font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                    isActive 
                      ? 'text-[#ea580c]' 
                      : 'text-white hover:text-[#ea580c]'
                  }`}
                >
                  <span className={isActive ? 'text-[#ea580c]' : 'text-slate-500'}>•</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Action Buttons - Compact Sleek Pills to Save Space & Keep 1 Line */}
          <div className="hidden sm:flex items-center gap-1.5 xl:gap-2 shrink-0">
            {/* Our Work Button (Sleek Space-Saving Pill) */}
            <button
              onClick={() => handleNavClick('portfolio')}
              className="flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full bg-[#2a303c] hover:bg-[#343c4b] text-white text-[11px] font-semibold transition-all border border-white/10 shrink-0 whitespace-nowrap"
            >
              <span>Our Work</span>
              <CheckCircle2 className="w-3 h-3 text-white/80" />
            </button>

            {/* Quotation Button (Sleek Space-Saving Orange Pill) */}
            <button
              onClick={() => handleNavClick('quote')}
              className="flex items-center gap-1 px-2.5 xl:px-3 py-1.5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white text-[11px] font-bold shadow-sm shadow-orange-500/25 transition-all shrink-0 whitespace-nowrap active:scale-95"
            >
              <span>Quotation</span>
              <FileText className="w-3 h-3 text-white" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => handleNavClick('quote')}
              className="px-3 py-1.5 rounded-full bg-[#ea580c] text-white text-xs font-bold flex items-center gap-1"
            >
              <FileText className="w-3 h-3" />
              <span>Quote</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-black border-b border-slate-800 px-4 pt-3 pb-6 animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold tracking-wider text-left ${
                    currentPage === item.id 
                      ? 'bg-orange-500/15 text-[#ea580c]' 
                      : 'text-slate-200 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[#ea580c]">•</span>
                    <span>{item.label}</span>
                  </div>
                  {item.hasDropdown && <span className="text-[10px] text-orange-400 uppercase">{SERVICES.length} Services</span>}
                </button>
              ))}

              <div className="pt-3 mt-2 border-t border-slate-800 flex gap-2">
                <button
                  onClick={() => handleNavClick('portfolio')}
                  className="flex-1 py-2 rounded-full bg-[#2a303c] text-white text-xs font-semibold text-center"
                >
                  Our Work
                </button>
                <button
                  onClick={() => handleNavClick('quote')}
                  className="flex-1 py-2 rounded-full bg-[#ea580c] text-white text-xs font-bold text-center"
                >
                  Quotation
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
