import React from 'react';
import { PageType } from '../types';
import { COMPANY_INFO, PILLARS, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { 
  Rocket, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Award, 
  Sparkles, 
  FileText,
  Building,
  Target,
  MessageCircle,
  Building2,
  Cpu,
  Layers,
  Zap,
  Server,
  Smartphone
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const getPillarIcon = (icon: string) => {
    switch (icon) {
      case 'Rocket': return <Rocket className="w-5 h-5 text-orange-400" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-orange-400" />;
      case 'Users': return <Users className="w-5 h-5 text-orange-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-orange-400" />;
      default: return <Sparkles className="w-5 h-5 text-orange-400" />;
    }
  };

  const steps = [
    {
      num: "01",
      title: "Discover & Assess",
      desc: "We analyze your business operational model, current customer touchpoints, retail flow, and digital competitors in Mutare and across Zimbabwe."
    },
    {
      num: "02",
      title: "Architect & Innovate",
      desc: "We engineer customized digital blueprints—whether selecting the optimal web framework, designing brand identities, or configuring POS hardware."
    },
    {
      num: "03",
      title: "Deploy & Implement",
      desc: "Our engineering and marketing specialists launch your website, train your retail staff on-site at your premises, and activate live ad campaigns."
    },
    {
      num: "04",
      title: "Measure & Grow",
      desc: "Through real-time analytics and transparent reporting, we continuously refine campaigns to maximize conversions, walk-ins, and return on investment."
    }
  ];

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  return (
    <div className="w-full space-y-14 pb-16">
      
      {/* Background Video Header Banner */}
      <PageHeaderBanner
        currentPage="about"
        badge="About Innovative Solutions"
        title="Engineering Commercial"
        highlightedWord="Excellence"
        subtitle="Mutare-headquartered technology and digital marketing powerhouse founded to deliver enterprise-grade digital systems and local retail automation across Zimbabwe."
        onNavigate={onNavigate}
      />

      {/* Origin Story & Strategic Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Narrative & Mission */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" />
              <span>Our Zimbabwe Mission</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Bridging World-Class Technology With Local Ground Realities
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <p>
                <strong>Innovative Solutions</strong> was founded to solve a fundamental challenge facing Zimbabwean enterprises: off-the-shelf foreign software is often too rigid, expensive, and disconnected from the unique economic and connectivity landscape of Zimbabwe.
              </p>
              <p>
                Operating from our physical offices at <strong>Shop 3, Badhella Arcade Mall in Mutare</strong>, we engineer custom web applications, deploy high-speed Point-of-Sale (POS) systems supporting dual-currency multi-till environments, build mobile apps, and execute data-driven digital marketing campaigns.
              </p>
              <p>
                From school management software running student fee accounting for institutions like <strong>Kimra Group of Schools</strong> to robust building supplies catalogs for <strong>Tintys Hardware</strong> and <strong>Cota Hardware</strong>, our systems are built for uptime, security, and measurable ROI.
              </p>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                <div className="text-lg sm:text-xl font-black text-orange-400">100%</div>
                <div className="text-[11px] text-slate-400">Locally Owned & Headquartered</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3">
                <div className="text-lg sm:text-xl font-black text-emerald-400">Shop 3</div>
                <div className="text-[11px] text-slate-400">Badhella Arcade Mall, Mutare</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 col-span-2 sm:col-span-1">
                <div className="text-lg sm:text-xl font-black text-sky-400">11+</div>
                <div className="text-[11px] text-slate-400">Verified Client Deployments</div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => openWhatsApp("Hello Innovative Solutions! I read about your background and would like to discuss our company's digital requirements.")}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors shadow-md shadow-emerald-950/40"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>Chat with Leadership on WhatsApp</span>
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors border border-slate-700"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Visit Our Office</span>
              </button>
            </div>
          </div>

          {/* Right Column: Physical Presence Card & Quick Facts */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Building className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider">Official Office Details</h3>
                <p className="text-[11px] text-slate-400">Zimbabwe Commercial Registration</p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <span className="text-[11px] font-medium text-slate-400">Head Office Location:</span>
                <p className="font-semibold text-white">
                  {COMPANY_INFO.address.shop}, {COMPANY_INFO.address.building}
                </p>
                <p className="text-slate-400 text-[11px]">
                  Landmark: {COMPANY_INFO.address.landmark}
                </p>
              </div>

              <div className="space-y-1 border-t border-slate-800 pt-2">
                <span className="text-[11px] font-medium text-slate-400">Direct Support Hotlines:</span>
                <div className="flex flex-col gap-1 font-semibold text-orange-400">
                  <a href={`tel:${COMPANY_INFO.phones[0].number.replace(/\s+/g, '')}`} className="hover:underline">
                    {COMPANY_INFO.phones[0].number} ({COMPANY_INFO.phones[0].label})
                  </a>
                  <a href={`tel:${COMPANY_INFO.phones[1].number.replace(/\s+/g, '')}`} className="hover:underline">
                    {COMPANY_INFO.phones[1].number} ({COMPANY_INFO.phones[1].label})
                  </a>
                </div>
              </div>

              <div className="space-y-1 border-t border-slate-800 pt-2">
                <span className="text-[11px] font-medium text-slate-400">Operating Hours:</span>
                <p className="text-slate-300 text-[11px]">
                  {COMPANY_INFO.operatingHours.weekdays}
                </p>
                <p className="text-slate-400 text-[11px]">
                  {COMPANY_INFO.operatingHours.saturday}
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
              <strong className="text-orange-400">Walk-ins Welcome:</strong> Visit us for on-site hardware inspections, POS system trials, or live software demonstrations.
            </div>
          </div>

        </div>
      </section>

      {/* Zimbabwe Enterprise Standards & Engineering Guarantees */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-orange-400 uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5" />
                <span>Enterprise Engineering Standards</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Why Zimbabwean Businesses Choose Innovative Solutions
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                We engineer systems directly adapted to the local economic environment — multi-currency financial flows, offline resilience, and rapid walk-in support in Mutare.
              </p>
            </div>
            <button
              onClick={() => onNavigate('portfolio')}
              className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 self-start sm:self-auto shadow-md shadow-orange-950/50 shrink-0"
            >
              <span>Explore Client Deployments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Dual-Currency Multi-Till Flow</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Native POS and web invoice accounting configured for USD cash, Nostro FCA swipe, EcoCash, and ZiG without fiscal friction or balancing discrepancies.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Zero-Downtime Offline Resilience</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Retail tills and inventory systems keep ringing up sales and printing receipts during power outages or internet interruptions, queuing sync for reconnection.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Building className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Physical Mutare Headquarters</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Visit Shop 3, Badhella Arcade Mall for hands-on cashier training, hardware test benches, and face-to-face consultations with our technical directors.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <MessageCircle className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">Direct WhatsApp Automation</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Seamless WhatsApp commercial journeys including instant quote generation, automated order dispatch notifications, and direct engineer hotlines.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">3-Month Comprehensive Warranty</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every website, software system, and POS package includes 90 days of dedicated maintenance, security updates, and performance tuning with zero extra cost.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white">High-Speed Low-Data Delivery</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Lightweight, mobile-first codebases engineered to load under 1.5 seconds even on low-bandwidth Econet and NetOne mobile connections.
              </p>
            </div>
          </div>

          {/* Client Portfolio Navigator Card */}
          <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-orange-400" />
                <span>Looking for Our Live Client Systems & Portfolios?</span>
              </div>
              <p className="text-xs text-slate-400">
                Inspect authentic deployments engineered for Kimra Group of Schools, Gateway Church, Tintys, Cota Hardware, Rockbase Fencing, and 7 other local brands.
              </p>
            </div>
            <button
              onClick={() => onNavigate('portfolio')}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-orange-400 text-xs font-semibold transition-colors flex items-center gap-1.5 self-start sm:self-auto border border-orange-500/30 shrink-0"
            >
              <span>View All 11 Clients on Portfolio Page</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Excellence */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-8">
          <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Our Core Pillars</span>
          <h2 className="text-xl sm:text-2xl font-bold text-white">What Sets Us Apart in Zimbabwe</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PILLARS.map((pillar, idx) => (
            <div key={idx} className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2.5 shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                {getPillarIcon(pillar.icon)}
              </div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">{pillar.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* The 4-Step Strategic Methodology */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Execution Framework</span>
            <h2 className="text-xl sm:text-2xl font-bold text-white">How We Turn Ideas into Revenue</h2>
            <p className="text-xs text-slate-400">
              Our proven four-stage cycle that ensures every web, marketing, or POS project hits key business milestones on budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {steps.map((st, i) => (
              <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-2 relative">
                <span className="text-xs font-mono font-bold text-orange-500/60 block">{st.num}</span>
                <h3 className="text-xs font-bold text-white uppercase tracking-wide">{st.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
