import React from 'react';
import { PageType } from '../types';
import { COMPANY_INFO, SERVICES, WEB_PACKAGES, formatWhatsAppUrl } from '../data/companyData';
import { Logo } from './Logo';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  MessageCircle,
  FileText
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (page: PageType, serviceId?: string) => {
    onNavigate(page, serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-300 relative overflow-hidden">
      {/* Top Gradient Glow Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-orange-500/80 to-transparent"></div>

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand & Mission Column (from flyer) */}
          <div className="lg:col-span-4 space-y-4">
            <Logo size="md" onClick={() => handleNav('home')} />

            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              {COMPANY_INFO.missionStatement}
            </p>

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[11px] font-semibold tracking-wider uppercase">
              <span>{COMPANY_INFO.motto}</span>
            </div>

            <div className="pt-2 flex flex-col gap-2 text-xs text-slate-300">
              <a 
                href={`tel:${COMPANY_INFO.phones[0].number.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 hover:text-orange-400 transition-colors"
              >
                <div className="w-5 h-5 rounded bg-slate-900 flex items-center justify-center text-orange-400 border border-slate-800 shrink-0">
                  <Phone className="w-3 h-3" />
                </div>
                <span className="font-medium">{COMPANY_INFO.phones[0].number} / {COMPANY_INFO.phones[1].number}</span>
              </a>

              <a 
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2 hover:text-orange-400 transition-colors"
              >
                <div className="w-5 h-5 rounded bg-slate-900 flex items-center justify-center text-orange-400 border border-slate-800 shrink-0">
                  <Mail className="w-3 h-3" />
                </div>
                <span>{COMPANY_INFO.email}</span>
              </a>

              <div className="flex items-start gap-2 text-slate-400">
                <div className="w-5 h-5 rounded bg-slate-900 flex items-center justify-center text-orange-400 border border-slate-800 shrink-0 mt-0.5">
                  <MapPin className="w-3 h-3" />
                </div>
                <span>{COMPANY_INFO.address.shop}, {COMPANY_INFO.address.building} ({COMPANY_INFO.address.landmark}), {COMPANY_INFO.address.city}</span>
              </div>
            </div>
          </div>

          {/* Core Services Column (The 8 Services from Flyer) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              <span>Our Services</span>
            </h4>
            <ul className="space-y-1 text-xs text-slate-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => handleNav('services', s.id)}
                    className="hover:text-orange-400 transition-colors text-left flex items-center gap-1.5 py-0.5 group"
                  >
                    <span className="text-[10px] text-orange-500/70 font-mono group-hover:text-orange-400">›</span>
                    <span>{s.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Packages */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              <span>Web Packages</span>
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              {WEB_PACKAGES.map((pkg) => (
                <li key={pkg.id}>
                  <button
                    onClick={() => handleNav('packages')}
                    className="hover:text-orange-400 transition-colors text-left flex flex-col group"
                  >
                    <span className="text-slate-200 group-hover:text-orange-400 font-medium">{pkg.name}</span>
                    <span className="text-[11px] text-orange-400">
                      {pkg.price > 0 ? `$${pkg.price}.00` : 'Custom Quote'}
                    </span>
                  </button>
                </li>
              ))}
              <li className="pt-2 border-t border-slate-800/80">
                <button
                  onClick={() => handleNav('quote')}
                  className="text-orange-400 hover:underline font-semibold flex items-center gap-1 text-xs"
                >
                  <span>Build Custom Quote</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Location & Office Hours Box (From Flyer) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
              <span>Visit Our Office</span>
            </h4>
            
            <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-orange-400 font-medium">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{COMPANY_INFO.address.building}</span>
              </div>
              <p className="text-[11px] text-slate-400">
                {COMPANY_INFO.address.shop}, {COMPANY_INFO.address.building}, {COMPANY_INFO.address.landmark}, {COMPANY_INFO.address.city}, Zimbabwe.
              </p>
              
              <div className="pt-2 border-t border-slate-800 space-y-1 text-[11px] text-slate-400">
                <div className="flex items-center gap-1.5 text-slate-300">
                  <Clock className="w-3 h-3 text-orange-500 shrink-0" />
                  <span>{COMPANY_INFO.operatingHours.weekdays}</span>
                </div>
                <div className="pl-4">
                  <span>{COMPANY_INFO.operatingHours.saturday}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={formatWhatsAppUrl("Hello Innovative Solutions, I would like to visit your office")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-1.5 px-2.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 text-emerald-400 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat with Us on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-3">
            <span>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="text-slate-400">Mutare, Zimbabwe</span>
          </div>

          {/* Social Links: GitHub, WhatsApp, Instagram ONLY */}
          <div className="flex items-center gap-3 text-slate-400">
            <a 
              href={formatWhatsAppUrl()} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50 transition-colors"
              title="WhatsApp: 0780 699 988"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.099.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.115.549 4.102 1.511 5.83l-1.605 5.865 6.035-1.583c1.669.914 3.578 1.43 5.609 1.43 6.627 0 12-5.373 12-12s-5.373-12-12-12z"/>
              </svg>
            </a>
            <a 
              href="https://instagram.com/mr_juice7" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-pink-400 hover:border-pink-500/50 transition-colors"
              title="Instagram: @mr_juice7"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a 
              href="https://github.com/mrjuice01" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
              title="GitHub: @mrjuice01"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
            </a>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
              <span>3-Month Warranty on All Deployed Systems</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
