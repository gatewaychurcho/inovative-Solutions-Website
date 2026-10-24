import React, { useState } from 'react';
import { PageType, ServiceItem } from '../types';
import { SERVICES, COMPANY_INFO, formatWhatsAppUrl } from '../data/companyData';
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
  Phone, 
  Sparkles, 
  Layers, 
  Wrench, 
  ChevronRight, 
  FileText,
  MessageCircle,
  Megaphone,
  Share2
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

  const activeService = SERVICES.find(s => s.id === activeServiceId) || SERVICES[0];

  const getServiceIcon = (iconName: string, className = "w-4 h-4") => {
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
    <div className="w-full space-y-12 pb-16">
      
      {/* Background Video Header Banner */}
      <PageHeaderBanner
        currentPage="services"
        badge={`${SERVICES.length} Core Capabilities`}
        title="Our Comprehensive Digital"
        highlightedWord="Services"
        subtitle="End-to-end web engineering, retail POS software, graphic design, social media management, and performance digital marketing."
        onNavigate={onNavigate}
      />

      {/* Main Interactive Service Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Compact Services List Navigation */}
          <div className="lg:col-span-4 space-y-1.5 bg-slate-900 border border-slate-800 rounded-xl p-2.5 shadow-sm">
            <div className="p-2 border-b border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Select a Service</span>
              <span className="text-[10px] text-orange-400 font-mono">{SERVICES.length.toString().padStart(2, '0')} Disciplines</span>
            </div>

            <div className="space-y-1">
              {SERVICES.map((service) => {
                const isSelected = service.id === activeServiceId;
                return (
                  <button
                    key={service.id}
                    onClick={() => setActiveServiceId(service.id)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left transition-all ${
                      isSelected
                        ? 'bg-orange-500/15 border border-orange-500/30 text-white'
                        : 'hover:bg-slate-800/80 text-slate-300 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className={`p-1.5 rounded-md shrink-0 ${isSelected ? 'bg-orange-500 text-white' : 'bg-slate-800 text-orange-400'}`}>
                        {getServiceIcon(service.iconName || '', "w-3.5 h-3.5")}
                      </div>
                      <span className="text-xs font-semibold truncate">{service.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500 shrink-0 ml-1">{service.number}</span>
                  </button>
                );
              })}
            </div>

            {/* Quick WhatsApp Hotline helper */}
            <div className="pt-2 border-t border-slate-800 px-2 text-[11px] text-slate-400 space-y-1">
              <div>Need direct advice?</div>
              <a 
                href={formatWhatsAppUrl("Hello! I would like direct engineering advice for my business.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat with an Engineer on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Detailed Service Panel */}
          <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6 shadow-sm">
            
            {/* Header info */}
            <div className="border-b border-slate-800 pb-5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded border border-orange-500/20">
                  Discipline {activeService.number}
                </span>
                <span className="text-xs text-slate-400">Mutare & Zimbabwe Deployments</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {activeService.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeService.longDesc}
              </p>
            </div>

            {/* Key Deliverables */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-orange-500" />
                <span>Guaranteed Project Deliverables</span>
              </h3>

              <div className="bg-slate-950 rounded-xl p-3.5 border border-slate-800/80 space-y-2">
                {activeService.deliverables.map((deliv, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <div className="w-4 h-4 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center shrink-0 text-[10px] font-bold">
                      {idx + 1}
                    </div>
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Ideal For & Technology Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-orange-500" />
                  <span>Target Business Scale</span>
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {activeService.idealFor}
                </p>
              </div>

              <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-orange-500" />
                  <span>Frameworks & Technologies</span>
                </h4>
                <div className="flex flex-wrap gap-1 pt-0.5">
                  {activeService.technologies.map((t) => (
                    <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-orange-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Bar with WhatsApp Integration */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-white">Ready to deploy {activeService.title}?</div>
                <div className="text-[11px] text-slate-400">Direct consultations and on-site demonstrations available.</div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openWhatsApp(`Hello Innovative Solutions! I would like to get a quote and consultation for ${activeService.title}.`)}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors shadow-md shadow-emerald-600/20 inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Inquire on WhatsApp</span>
                </button>

                <button
                  onClick={() => onNavigate('quote', activeService.id)}
                  className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-semibold text-xs transition-colors shadow-md shadow-orange-500/20 inline-flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Custom Quote</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Cross-Service Overview Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-4">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Need a Bundled Marketing & Tech Solution?
          </h3>
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            Most businesses combine Web Development with POS Software Installation or Small Business Marketing for maximum impact.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button
              onClick={() => onNavigate('packages')}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>View Web Packages</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onNavigate('quote')}
              className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Open Quote Estimator</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
