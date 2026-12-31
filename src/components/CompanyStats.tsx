import React from 'react';
import {
  Clock,
  Users,
  Briefcase,
  ShieldCheck,
  ArrowUpRight,
  MonitorCheck,
  Store,
  GraduationCap,
  Network
} from 'lucide-react';
import { PageType } from '../types';
import { CountUp } from './CountUp';

interface CompanyStatsProps {
  onNavigate?: (page: PageType) => void;
}

export const CompanyStats: React.FC<CompanyStatsProps> = ({ onNavigate }) => {
  return (
    <section id="company-stats-section" className="bg-[#111111] py-24 border-b border-white/[0.06]">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-14">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
              Measurable Business Impact
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-semibold text-white tracking-tight">
              Proven Performance & Customer ROI
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              We deliver concrete business outcomes for Zimbabwean enterprises. Explore our audited project delivery count, cumulative operational hours saved for managers and school heads, and expanding institutional client network.
            </p>
          </div>

          {onNavigate && (
            <button
              id="view-client-portfolio-stats-btn"
              onClick={() => onNavigate('portfolio')}
              className="px-6 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-white text-xs sm:text-sm font-medium transition-colors inline-flex items-center gap-2 border border-white/10 self-start md:self-auto cursor-pointer shrink-0"
            >
              <span>Explore Real Clients</span>
              <ArrowUpRight className="w-4 h-4 text-[#FF932E]" />
            </button>
          )}
        </div>

        {/* Primary Metric Scorecards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            id="stat-card-projects"
            className="bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 transition-colors space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-display font-medium text-neutral-400 uppercase tracking-[0.16em]">
                Projects Completed
              </span>
              <Briefcase className="w-4 h-4 text-[#FF932E]" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl sm:text-5xl font-display font-semibold text-white tracking-tight">
                <CountUp end={68} suffix="+" duration={2200} />
              </span>
              <span className="text-xs font-medium text-[#FF932E]">100% Deployed</span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Custom websites, multi-till POS setups, school portals, and corporate branding suites delivered.
            </p>
          </div>

          <div
            id="stat-card-clients"
            className="bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 transition-colors space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-display font-medium text-neutral-400 uppercase tracking-[0.16em]">
                Clients Served
              </span>
              <Users className="w-4 h-4 text-[#FF932E]" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl sm:text-5xl font-display font-semibold text-white tracking-tight">
                <CountUp end={52} suffix="+" duration={2200} />
              </span>
              <span className="text-xs font-medium text-[#FF932E]">Manicaland & Beyond</span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Schools, retail supermarkets, faith ministries, and engineering firms in Mutare, Harare & beyond.
            </p>
          </div>

          <div
            id="stat-card-hours"
            className="bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 transition-colors space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-display font-medium text-neutral-400 uppercase tracking-[0.16em]">
                Customer Hours Saved
              </span>
              <Clock className="w-4 h-4 text-[#FF932E]" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl sm:text-5xl font-display font-semibold text-brand-gradient tracking-tight">
                <CountUp end={4850} suffix="+" duration={2500} />
              </span>
              <span className="text-xs font-medium text-neutral-400">Hours / Yr</span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Saved via fast barcode checkouts, automated school report cards, and instant WhatsApp workflows.
            </p>
          </div>

          <div
            id="stat-card-uptime"
            className="bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 transition-colors space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-display font-medium text-neutral-400 uppercase tracking-[0.16em]">
                System Reliability
              </span>
              <ShieldCheck className="w-4 h-4 text-[#FF932E]" />
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl sm:text-5xl font-display font-semibold text-white tracking-tight">
                <CountUp end={99.8} decimals={1} suffix="%" duration={2000} />
              </span>
              <span className="text-xs font-medium text-[#FF932E]">Offline Ready</span>
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Offline-tolerant POS registers with dual-currency multi-till ledger resilience and local walk-in support.
            </p>
          </div>
        </div>

        {/* Active Deployments Breakdown */}
        <div className="rounded-2xl bg-black border border-white/[0.08] p-6 sm:p-8 space-y-6">
          <div className="text-xs font-display font-medium text-neutral-300 uppercase tracking-[0.2em]">
            Active Deployments Across Zimbabwean Industries
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="pt-2 md:pt-0">
              <div className="flex items-center gap-2 text-neutral-400 text-xs mb-2">
                <MonitorCheck className="w-4 h-4 text-[#FF932E] shrink-0" />
                <span>Web & Portals</span>
              </div>
              <div className="text-3xl font-display font-semibold text-white">
                <CountUp end={26} suffix="+" duration={1800} />
              </div>
              <div className="text-xs text-neutral-500 mt-1">High-speed web platforms</div>
            </div>

            <div className="pt-4 md:pt-0 md:pl-6">
              <div className="flex items-center gap-2 text-neutral-400 text-xs mb-2">
                <Store className="w-4 h-4 text-[#FF932E] shrink-0" />
                <span>Retail & POS Tills</span>
              </div>
              <div className="text-3xl font-display font-semibold text-white">
                <CountUp end={18} suffix="+" duration={1800} />
              </div>
              <div className="text-xs text-neutral-500 mt-1">Dual-currency multi-tills</div>
            </div>

            <div className="pt-4 md:pt-0 md:pl-6">
              <div className="flex items-center gap-2 text-neutral-400 text-xs mb-2">
                <GraduationCap className="w-4 h-4 text-[#FF932E] shrink-0" />
                <span>School Systems</span>
              </div>
              <div className="text-3xl font-display font-semibold text-white">
                <CountUp end={12} suffix="+" duration={1800} />
              </div>
              <div className="text-xs text-neutral-500 mt-1">Automated report cards</div>
            </div>

            <div className="pt-4 md:pt-0 md:pl-6">
              <div className="flex items-center gap-2 text-neutral-400 text-xs mb-2">
                <Network className="w-4 h-4 text-[#FF932E] shrink-0" />
                <span>CCTV & Hardware</span>
              </div>
              <div className="text-3xl font-display font-semibold text-white">
                <CountUp end={14} suffix="+" duration={1800} />
              </div>
              <div className="text-xs text-neutral-500 mt-1">Enterprise networking</div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-neutral-400">
            <div>
              <strong className="text-white">4,850+ hrs:</strong> Administrative time saved across schools & retailers
            </div>
            <div>
              <strong className="text-white">68+ systems:</strong> Zero critical data loss recorded since launch
            </div>
            <div>
              <strong className="text-white">100% walk-in support:</strong> Direct engineering access at Badhella Arcade Mall
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
