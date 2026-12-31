import React from 'react';
import { PageType } from '../types';
import { COMPANY_INFO, PILLARS, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { CompanyStats } from '../components/CompanyStats';
import {
  Rocket,
  TrendingUp,
  Users,
  ShieldCheck,
  ArrowRight,
  Phone,
  Sparkles,
  Building,
  MessageCircle,
  Building2,
  Layers,
  Zap,
  Server
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const getPillarIcon = (icon: string) => {
    const cls = 'w-5 h-5 text-[#FF932E]';
    switch (icon) {
      case 'Rocket': return <Rocket className={cls} />;
      case 'TrendingUp': return <TrendingUp className={cls} />;
      case 'Users': return <Users className={cls} />;
      case 'ShieldCheck': return <ShieldCheck className={cls} />;
      default: return <Sparkles className={cls} />;
    }
  };

  const steps = [
    {
      num: '01',
      title: 'Discover & Assess',
      desc: 'We analyze your business operational model, current customer touchpoints, retail flow, and digital competitors in Mutare and across Zimbabwe.'
    },
    {
      num: '02',
      title: 'Architect & Innovate',
      desc: 'We engineer customized digital blueprints—whether selecting the optimal web framework, designing brand identities, or configuring POS hardware.'
    },
    {
      num: '03',
      title: 'Deploy & Implement',
      desc: 'Our engineering and marketing specialists launch your website, train your retail staff on-site at your premises, and activate live ad campaigns.'
    },
    {
      num: '04',
      title: 'Measure & Grow',
      desc: 'Through real-time analytics and transparent reporting, we continuously refine campaigns to maximize conversions, walk-ins, and return on investment.'
    }
  ];

  const standards = [
    {
      icon: <Layers className="w-5 h-5 text-[#FF932E]" />,
      title: 'Dual-Currency Multi-Till Flow',
      desc: 'Native POS and web invoice accounting configured for USD cash, Nostro FCA swipe, EcoCash, and ZiG without fiscal friction or balancing discrepancies.'
    },
    {
      icon: <Server className="w-5 h-5 text-[#FF932E]" />,
      title: 'Zero-Downtime Offline Resilience',
      desc: 'Retail tills and inventory systems keep ringing up sales and printing receipts during power outages or internet interruptions, queuing sync for reconnection.'
    },
    {
      icon: <Building className="w-5 h-5 text-[#FF932E]" />,
      title: 'Physical Mutare Headquarters',
      desc: 'Visit Shop 3, Badhella Arcade Mall for hands-on cashier training, hardware test benches, and face-to-face consultations with our technical directors.'
    },
    {
      icon: <MessageCircle className="w-5 h-5 text-[#FF932E]" />,
      title: 'Direct WhatsApp Automation',
      desc: 'Seamless WhatsApp commercial journeys including instant quote generation, automated order dispatch notifications, and direct engineer hotlines.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#FF932E]" />,
      title: '3-Month Comprehensive Warranty',
      desc: 'Every website, software system, and POS package includes 90 days of dedicated maintenance, security updates, and performance tuning with zero extra cost.'
    },
    {
      icon: <Zap className="w-5 h-5 text-[#FF932E]" />,
      title: 'High-Speed Low-Data Delivery',
      desc: 'Lightweight, mobile-first codebases engineered to load under 1.5 seconds even on low-bandwidth Econet and NetOne mobile connections.'
    }
  ];

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  return (
    <div className="w-full bg-black text-neutral-100">
      <PageHeaderBanner
        currentPage="about"
        badge="About Innovative Solutions"
        title="Engineering Commercial"
        highlightedWord="Excellence"
        subtitle="Mutare-headquartered technology and digital marketing powerhouse founded to deliver enterprise-grade digital systems and local retail automation across Zimbabwe."
        onNavigate={onNavigate}
      />

      {/* Origin Story & Physical Presence */}
      <section className="bg-black py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Our Zimbabwe Mission · Mutare Founded
              </p>

              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white leading-tight">
                Bridging World-Class Technology With Local Ground Realities
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-neutral-300 leading-relaxed">
                <p>
                  <strong className="text-white">Innovative Solutions</strong> was founded to solve a fundamental challenge facing Zimbabwean enterprises: off-the-shelf foreign software is often too rigid, expensive, and disconnected from the unique economic and connectivity landscape of Zimbabwe.
                </p>
                <p>
                  Operating from our physical offices at <strong className="text-white">Shop 3, Badhella Arcade Mall in Mutare</strong>, we engineer custom web applications, deploy high-speed Point-of-Sale (POS) systems supporting dual-currency multi-till environments, build mobile apps, and execute data-driven digital marketing campaigns.
                </p>
                <p>
                  From school management software running student fee accounting for institutions like <strong className="text-white">Kimra Group of Schools</strong> to robust building supplies catalogs for <strong className="text-white">Tintys Hardware</strong> and <strong className="text-white">Cota Hardware</strong>, our systems are built for uptime, security, and measurable ROI.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
                <div className="bg-[#111111] border border-white/[0.08] rounded-2xl p-5">
                  <div className="text-2xl font-display font-semibold text-[#FF932E]">100%</div>
                  <div className="text-xs text-neutral-400 mt-1">Locally Owned & Headquartered</div>
                </div>
                <div className="bg-[#111111] border border-white/[0.08] rounded-2xl p-5">
                  <div className="text-2xl font-display font-semibold text-white">Shop 3</div>
                  <div className="text-xs text-neutral-400 mt-1">Badhella Arcade Mall, Mutare</div>
                </div>
                <div className="bg-[#111111] border border-white/[0.08] rounded-2xl p-5 col-span-2 sm:col-span-1">
                  <div className="text-2xl font-display font-semibold text-white">11+</div>
                  <div className="text-xs text-neutral-400 mt-1">Verified Client Deployments</div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={() =>
                    openWhatsApp(
                      "Hello Innovative Solutions! I read about your background and would like to discuss our company's digital requirements."
                    )
                  }
                  className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Leadership on WhatsApp</span>
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors border border-white/10 cursor-pointer"
                >
                  <Phone className="w-4 h-4 text-[#FF932E]" />
                  <span>Visit Our Office</span>
                </button>
              </div>
            </div>

            {/* Office Details Card */}
            <div className="lg:col-span-5 bg-[#111111] border border-white/10 rounded-2xl p-7 space-y-6">
              <div className="flex items-center gap-3.5 border-b border-white/10 pb-5">
                <div className="w-11 h-11 rounded-full bg-black border border-[#FF932E]/30 flex items-center justify-center text-[#FF932E]">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-display font-semibold text-white uppercase tracking-[0.14em]">
                    Official Office Details
                  </h3>
                  <p className="text-xs text-neutral-400 mt-0.5">Zimbabwe Commercial Registration</p>
                </div>
              </div>

              <div className="space-y-4 text-sm">
                <div className="space-y-1">
                  <span className="text-xs text-neutral-500 uppercase tracking-wider font-display">
                    Head Office Location
                  </span>
                  <p className="font-semibold text-white">
                    {COMPANY_INFO.address.shop}, {COMPANY_INFO.address.building}
                  </p>
                  <p className="text-neutral-400 text-xs">
                    Landmark: {COMPANY_INFO.address.landmark}
                  </p>
                </div>

                <div className="space-y-1.5 border-t border-white/10 pt-4">
                  <span className="text-xs text-neutral-500 uppercase tracking-wider font-display">
                    Direct Support Hotlines
                  </span>
                  <div className="flex flex-col gap-1.5 font-medium text-[#FF932E]">
                    <a href={`tel:${COMPANY_INFO.phones[0].number.replace(/\s+/g, '')}`} className="hover:underline">
                      {COMPANY_INFO.phones[0].number} ({COMPANY_INFO.phones[0].label})
                    </a>
                    <a href={`tel:${COMPANY_INFO.phones[1].number.replace(/\s+/g, '')}`} className="hover:underline">
                      {COMPANY_INFO.phones[1].number} ({COMPANY_INFO.phones[1].label})
                    </a>
                  </div>
                </div>

                <div className="space-y-1 border-t border-white/10 pt-4">
                  <span className="text-xs text-neutral-500 uppercase tracking-wider font-display">
                    Operating Hours
                  </span>
                  <p className="text-neutral-300 text-xs">{COMPANY_INFO.operatingHours.weekdays}</p>
                  <p className="text-neutral-400 text-xs">{COMPANY_INFO.operatingHours.saturday}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black border border-white/[0.08] text-xs text-neutral-300 leading-relaxed">
                <strong className="text-[#FF932E]">Walk-ins Welcome:</strong> Visit us for on-site hardware inspections, POS system trials, or live software demonstrations.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Engineering Standards */}
      <section className="bg-[#111111] py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Enterprise Engineering Standards
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
                Why Zimbabwean Businesses Choose Innovative Solutions
              </h2>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We engineer systems directly adapted to the local economic environment — multi-currency financial flows, offline resilience, and rapid walk-in support in Mutare.
              </p>
            </div>
            <button
              onClick={() => onNavigate('portfolio')}
              className="px-6 py-3 rounded-full bg-brand-gradient text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 self-start sm:self-auto shrink-0 cursor-pointer"
            >
              <span>Explore Client Deployments</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {standards.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 space-y-4 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-black border border-[#FF932E]/30 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-lg font-display font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-black border border-[#FF932E]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="text-base font-display font-semibold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#FF932E]" />
                <span>Looking for Our Live Client Systems & Portfolios?</span>
              </div>
              <p className="text-sm text-neutral-400">
                Inspect authentic deployments engineered for Kimra Group of Schools, Gateway Church, Tintys, Cota Hardware, Rockbase Fencing, and 6 other local brands.
              </p>
            </div>
            <button
              onClick={() => onNavigate('portfolio')}
              className="px-6 py-3 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 self-start sm:self-auto border border-white/15 shrink-0 cursor-pointer"
            >
              <span>View All 11 Clients</span>
              <ArrowRight className="w-4 h-4 text-[#FF932E]" />
            </button>
          </div>
        </div>
      </section>

      {/* Proven Performance & Customer ROI */}
      <CompanyStats onNavigate={onNavigate} />

      {/* 4 Core Pillars (fixed pillar.desc!) */}
      <section className="bg-black py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="text-center space-y-2.5 mb-12">
            <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
              Our Core Pillars
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
              What Sets Us Apart in Zimbabwe
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="bg-[#111111] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 space-y-4 transition-colors"
              >
                <div className="w-11 h-11 rounded-full bg-black border border-[#FF932E]/30 flex items-center justify-center">
                  {getPillarIcon(pillar.icon)}
                </div>
                <h3 className="text-base font-display font-semibold text-white">{pillar.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Execution Framework */}
      <section className="bg-[#111111] py-20">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
              Execution Framework
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
              How We Turn Ideas into Revenue
            </h2>
            <p className="text-sm text-neutral-400">
              Our proven four-stage cycle that ensures every web, marketing, or POS project hits key business milestones on budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st) => (
              <div
                key={st.num}
                className="bg-[#181818] border border-white/[0.08] rounded-2xl p-7 space-y-3"
              >
                <span className="text-3xl font-display font-light text-[#FF932E] block">
                  {st.num}
                </span>
                <h3 className="text-base font-display font-semibold text-white">{st.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
