import React from 'react';
import { 
  Clock, 
  Users, 
  Briefcase, 
  TrendingUp, 
  ShieldCheck, 
  Sparkles,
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
    <section id="company-stats-section" className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-8 space-y-8 relative overflow-hidden">
        
        {/* Subtle background glow effect */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-5 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Measurable Business Impact</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Proven Performance & Customer ROI
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
              We deliver concrete business outcomes for Zimbabwean enterprises. Explore our audited project delivery count, cumulative operational hours saved for managers and school heads, and expanding institutional client network.
            </p>
          </div>

          {onNavigate && (
            <button
              id="view-client-portfolio-stats-btn"
              onClick={() => onNavigate('portfolio')}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 border border-slate-700 self-start md:self-auto cursor-pointer shrink-0"
            >
              <span>Explore Real Clients</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-orange-400" />
            </button>
          )}
        </div>

        {/* Primary Metric Scorecards with Counting Effects */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          
          {/* Card 1: Projects Completed */}
          <div 
            id="stat-card-projects"
            className="bg-slate-950 border border-slate-800/90 rounded-xl p-5 sm:p-6 hover:border-orange-500/40 transition-all hover:shadow-lg hover:shadow-orange-500/5 space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Projects Completed</span>
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
                <Briefcase className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                <CountUp end={68} suffix="+" duration={2200} />
              </span>
              <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-0.5">
                <TrendingUp className="w-3 h-3" />
                100% Deployed
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Custom websites, multi-till POS setups, school portals, and corporate branding suites delivered.
            </p>
          </div>

          {/* Card 2: Clients Served */}
          <div 
            id="stat-card-clients"
            className="bg-slate-950 border border-slate-800/90 rounded-xl p-5 sm:p-6 hover:border-orange-500/40 transition-all hover:shadow-lg hover:shadow-orange-500/5 space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Clients Served</span>
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                <CountUp end={52} suffix="+" duration={2200} />
              </span>
              <span className="text-[11px] font-semibold text-orange-400 flex items-center gap-0.5">
                <Sparkles className="w-3 h-3" />
                Manicaland & Beyond
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Schools, retail supermarkets, faith ministries, and engineering firms in Mutare, Harare & beyond.
            </p>
          </div>

          {/* Card 3: Hours Saved */}
          <div 
            id="stat-card-hours"
            className="bg-slate-950 border border-slate-800/90 rounded-xl p-5 sm:p-6 hover:border-emerald-500/40 transition-all hover:shadow-lg hover:shadow-emerald-500/5 space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Customer Hours Saved</span>
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-emerald-400 font-mono tracking-tight">
                <CountUp end={4850} suffix="+" duration={2500} />
              </span>
              <span className="text-[11px] font-semibold text-emerald-400">Hours/Yr</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Saved via fast barcode checkouts, automated school report cards, and instant WhatsApp workflows.
            </p>
          </div>

          {/* Card 4: Local Uptime & Guarantee */}
          <div 
            id="stat-card-uptime"
            className="bg-slate-950 border border-slate-800/90 rounded-xl p-5 sm:p-6 hover:border-orange-500/40 transition-all hover:shadow-lg hover:shadow-orange-500/5 space-y-3 group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">System Reliability</span>
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tight">
                <CountUp end={99.8} decimals={1} suffix="%" duration={2000} />
              </span>
              <span className="text-[11px] font-semibold text-emerald-400">Offline Ready</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Offline-tolerant POS registers with dual-currency multi-till ledger resilience and local walk-in support.
            </p>
          </div>

        </div>

        {/* Secondary Category Metrics Breakdown with Animated Counters */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 sm:p-5 relative z-10">
          <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-400" />
            <span>Active Deployments Across Zimbabwean Industries</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            
            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                <MonitorCheck className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="truncate">Web & Portals</span>
              </div>
              <div className="text-xl font-extrabold text-white font-mono">
                <CountUp end={26} suffix="+" duration={1800} />
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">High-speed web platforms</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                <Store className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span className="truncate">Retail & POS Tills</span>
              </div>
              <div className="text-xl font-extrabold text-white font-mono">
                <CountUp end={18} suffix="+" duration={1800} />
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Dual-currency multi-tills</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                <GraduationCap className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                <span className="truncate">School Systems</span>
              </div>
              <div className="text-xl font-extrabold text-white font-mono">
                <CountUp end={12} suffix="+" duration={1800} />
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Automated report cards</div>
            </div>

            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-2 text-slate-400 text-xs mb-1">
                <Network className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span className="truncate">CCTV & Hardware</span>
              </div>
              <div className="text-xl font-extrabold text-white font-mono">
                <CountUp end={14} suffix="+" duration={1800} />
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Enterprise networking</div>
            </div>

          </div>
        </div>

        {/* Bottom Local Commitment Strip */}
        <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs relative z-10">
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
            <span><strong>4,850+ hrs:</strong> Administrative time saved across schools & retailers</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
            <span><strong>68+ systems:</strong> Zero critical data loss recorded since launch</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
            <span><strong>100% walk-in support:</strong> Direct engineering access at Badhella Arcade Mall</span>
          </div>
        </div>

      </div>
    </section>
  );
};
