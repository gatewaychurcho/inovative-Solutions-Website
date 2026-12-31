import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { SERVICES, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import {
  Target,
  Store,
  CodeXml,
  Palette,
  SmartphoneNfc,
  Briefcase,
  LineChart,
  Cpu,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Wrench,
  FileText,
  MessageCircle,
  Megaphone,
  Share2,
  Check
} from 'lucide-react';

interface ServicesPageProps {
  initialServiceId?: string;
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialServiceId,
  onNavigate
}) => {
  const [activeServiceId, setActiveServiceId] = useState<string>(
    initialServiceId || SERVICES[0].id
  );

  useEffect(() => {
    if (initialServiceId) {
      setActiveServiceId(initialServiceId);
    }
  }, [initialServiceId]);

  const activeService = SERVICES.find((s) => s.id === activeServiceId) || SERVICES[0];

  const getServiceIcon = (iconName: string, className = 'w-4 h-4') => {
    switch (iconName) {
      case 'Target': return <Target className={className} />;
      case 'Store': return <Store className={className} />;
      case 'CodeXml': return <CodeXml className={className} />;
      case 'Palette': return <Palette className={className} />;
      case 'SmartphoneNfc': return <SmartphoneNfc className={className} />;
      case 'Briefcase': return <Briefcase className={className} />;
      case 'LineChart': return <LineChart className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Megaphone': return <Megaphone className={className} />;
      case 'Share2': return <Share2 className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  return (
    <div className="w-full bg-black text-neutral-100">
      <PageHeaderBanner
        currentPage="services"
        badge={`${SERVICES.length} Core Capabilities`}
        title="Our Comprehensive Digital"
        highlightedWord="Services"
        subtitle="End-to-end web engineering, retail POS software, graphic design, social media management, and performance digital marketing."
        onNavigate={onNavigate}
      />

      {/* Main Interactive Service Showcase */}
      <section className="bg-black py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar Selector */}
            <div className="lg:col-span-4 bg-[#111111] border border-white/10 rounded-2xl p-4 space-y-2 lg:sticky lg:top-28">
              <div className="px-3 py-2.5 border-b border-white/10 flex items-center justify-between">
                <span className="text-xs font-display font-semibold text-neutral-300 uppercase tracking-[0.16em]">
                  Select a Service
                </span>
                <span className="text-xs text-[#FF932E] font-display">
                  {SERVICES.length.toString().padStart(2, '0')} Disciplines
                </span>
              </div>

              <div className="space-y-1 pt-1">
                {SERVICES.map((service) => {
                  const isSelected = service.id === activeServiceId;
                  return (
                    <button
                      key={service.id}
                      onClick={() => {
                        setActiveServiceId(service.id);
                        onNavigate('services', service.id);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-3 rounded-xl text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FF932E]/15 border border-[#FF932E]/50 text-white'
                          : 'hover:bg-white/[0.05] text-neutral-300 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-brand-gradient text-white'
                              : 'bg-black border border-white/10 text-[#FF932E]'
                          }`}
                        >
                          {getServiceIcon(service.iconName || '', 'w-3.5 h-3.5')}
                        </div>
                        <span className="text-xs sm:text-[13px] font-medium truncate">
                          {service.title}
                        </span>
                      </div>
                      <span
                        className={`text-xs font-display shrink-0 ml-2 ${
                          isSelected ? 'text-[#FF932E]' : 'text-neutral-600'
                        }`}
                      >
                        {service.number}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 mt-2 border-t border-white/10 px-3 text-xs text-neutral-400 space-y-1.5">
                <div>Need direct advice?</div>
                <a
                  href={formatWhatsAppUrl('Hello! I would like direct engineering advice for my business.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF932E] hover:text-[#FFA24A] font-semibold inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat with an Engineer on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Detailed Service Panel */}
            <div className="lg:col-span-8 bg-[#111111] border border-white/10 rounded-2xl p-7 sm:p-10 space-y-8">
              <div className="border-b border-white/10 pb-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-display font-medium tracking-[0.2em] uppercase text-[#FF932E]">
                    Discipline {activeService.number} {activeService.badge ? `• ${activeService.badge}` : ''}
                  </span>
                  <span className="text-xs text-neutral-400">Mutare & Zimbabwe Deployments</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-display font-semibold text-white tracking-tight">
                  {activeService.title}
                </h2>

                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {activeService.fullDesc}
                </p>
              </div>

              {/* Key Benefits (previously unused in UI!) */}
              {activeService.benefits && activeService.benefits.length > 0 && (
                <div className="space-y-3.5">
                  <h3 className="text-xs font-display font-semibold text-white uppercase tracking-[0.18em]">
                    Business Outcomes & Benefits
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeService.benefits.map((benefit, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-4 rounded-xl bg-black border border-white/[0.08] text-xs sm:text-sm text-neutral-300 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#FF932E] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Guaranteed Project Deliverables */}
              <div className="space-y-3.5">
                <h3 className="text-xs font-display font-semibold text-white uppercase tracking-[0.18em] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#FF932E]" />
                  <span>Guaranteed Project Deliverables</span>
                </h3>

                <div className="bg-black rounded-xl p-5 border border-white/[0.08] space-y-3">
                  {activeService.deliverables.map((deliv, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm text-neutral-200">
                      <span className="w-6 h-6 rounded-full bg-[#FF932E]/15 border border-[#FF932E]/40 text-[#FF932E] flex items-center justify-center shrink-0 text-xs font-display font-semibold">
                        {idx + 1}
                      </span>
                      <span>{deliv}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideal For & Technologies */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-black p-5 rounded-xl border border-white/[0.08] space-y-2">
                  <h4 className="text-xs font-display font-semibold text-neutral-200 uppercase tracking-[0.16em] flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#FF932E]" />
                    <span>Target Business Scale</span>
                  </h4>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {activeService.idealFor}
                  </p>
                </div>

                <div className="bg-black p-5 rounded-xl border border-white/[0.08] space-y-3">
                  <h4 className="text-xs font-display font-semibold text-neutral-200 uppercase tracking-[0.16em] flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-[#FF932E]" />
                    <span>Frameworks & Technologies</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeService.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-[#181818] border border-white/10 text-neutral-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-display font-semibold text-white">
                    Ready to deploy {activeService.title}?
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    Direct consultations and on-site demonstrations available.
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() =>
                      openWhatsApp(
                        `Hello Innovative Solutions! I would like to get a quote and consultation for ${activeService.title}.`
                      )
                    }
                    className="px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-semibold text-xs transition-colors inline-flex items-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </button>

                  <button
                    onClick={() => onNavigate('quote', activeService.id)}
                    className="px-5 py-2.5 rounded-full bg-brand-gradient text-white font-semibold text-xs transition-all inline-flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Custom Quote</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bundled CTA */}
      <section className="bg-[#111111] py-20">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 text-center space-y-5">
          <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
            Multi-Disciplinary Bundles
          </p>
          <h3 className="text-2xl sm:text-4xl font-display font-semibold text-white tracking-tight">
            Need a Bundled Marketing & Tech Solution?
          </h3>
          <p className="text-sm sm:text-base text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Most businesses combine Web Development with POS Software Installation or Small Business Marketing for maximum impact.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('packages')}
              className="px-6 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>View Web Packages</span>
              <ArrowRight className="w-4 h-4 text-[#FF932E]" />
            </button>
            <button
              onClick={() => onNavigate('quote')}
              className="px-6 py-3 rounded-full bg-brand-gradient text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Open Quote Estimator</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
