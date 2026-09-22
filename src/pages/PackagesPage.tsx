import React, { useState } from 'react';
import { PageType } from '../types';
import { WEB_PACKAGES, SPECIALIZED_PACKAGES, FAQS, COMPANY_INFO, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  HelpCircle, 
  ShieldCheck, 
  Phone, 
  Sparkles, 
  Clock, 
  FileText,
  MessageCircle
} from 'lucide-react';

interface PackagesPageProps {
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onNavigate }) => {
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'ZWG'>('USD');
  const rate = 27.5; 

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  const formatPrice = (usd: number) => {
    if (usd === 0) return 'Custom Quote';
    if (selectedCurrency === 'USD') return `$${usd}.00`;
    return `ZiG ${(usd * rate).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  };

  const comparisonFeatures = [
    { name: "Number of Pages", basic: "Up to 5 Pages", standard: "Up to 10 Pages", advanced: "Unlimited Pages", custom: "Bespoke" },
    { name: "Mobile & Tablet Optimization", basic: true, standard: true, advanced: true, custom: true },
    { name: "Content Management (CMS)", basic: false, standard: true, advanced: true, custom: true },
    { name: "E-Commerce Shopping Cart", basic: false, standard: false, advanced: true, custom: true },
    { name: "Local Payments (EcoCash/Paynow)", basic: false, standard: "Add-on", advanced: true, custom: true },
    { name: "Interactive Contact & Quote Forms", basic: true, standard: true, advanced: true, custom: true },
    { name: "Google Analytics 4 Tracking", basic: false, standard: true, advanced: true, custom: true },
    { name: "Google Business Profile Setup", basic: false, standard: true, advanced: true, custom: true },
    { name: "Search Engine Optimization (SEO)", basic: "Basic", standard: "Full SEO Suite", advanced: "Advanced Indexing", custom: "Enterprise" },
    { name: "POS System Integration", basic: false, standard: false, advanced: "Catalog Sync", custom: "Full 2-Way Sync" },
    { name: "Turnaround Time", basic: "3-5 Days", standard: "5-8 Days", advanced: "10-14 Days", custom: "Custom Schedule" },
    { name: "Technical Support Included", basic: "1 Month", standard: "2 Months", advanced: "3 Months VIP", custom: "Dedicated SLA" }
  ];

  return (
    <div className="w-full space-y-12 pb-16">
      
      {/* Background Video Header Banner */}
      <PageHeaderBanner
        currentPage="packages"
        badge="Fixed Pricing • No Hidden Costs"
        title="Web Design & Digital"
        highlightedWord="Packages"
        subtitle="High quality, affordable online solutions tailored for Zimbabwean businesses, retail shops, and corporate enterprises."
        onNavigate={onNavigate}
      />

      {/* Currency Switcher */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-end">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold">
          <button
            onClick={() => setSelectedCurrency('USD')}
            className={`px-3 py-1 rounded-md transition-colors ${
              selectedCurrency === 'USD' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            USD ($)
          </button>
          <button
            onClick={() => setSelectedCurrency('ZWG')}
            className={`px-3 py-1 rounded-md transition-colors ${
              selectedCurrency === 'ZWG' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            ZiG (ZWG)
          </button>
        </div>
      </div>

      {/* Main Pricing Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WEB_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-xl p-5 flex flex-col justify-between transition-all relative ${
                pkg.popular
                  ? 'bg-slate-900 border-2 border-orange-500 shadow-lg shadow-orange-500/15'
                  : 'bg-slate-900/90 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-bold tracking-wider uppercase shadow-sm flex items-center gap-1">
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>MOST POPULAR</span>
                </div>
              )}

              <div>
                <div className="text-sm font-bold text-white">{pkg.name}</div>
                <p className="text-xs text-slate-400 mt-1 min-h-[32px]">{pkg.description}</p>

                {/* Price Display */}
                <div className="my-4 flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-bold text-white">
                    {formatPrice(pkg.price)}
                  </span>
                  {pkg.originalPrice && selectedCurrency === 'USD' && (
                    <span className="text-xs text-slate-500 line-through">
                      ${pkg.originalPrice}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-orange-400 font-medium pb-3 mb-3 border-b border-slate-800">
                  <Clock className="w-3 h-3" />
                  <span>Delivery: {pkg.deliveryTime}</span>
                </div>

                {/* Features */}
                <ul className="space-y-2 text-xs text-slate-300">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
                      <span className="text-[11px] leading-tight">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Order Directly via WhatsApp */}
              <div className="mt-5 pt-3 border-t border-slate-800">
                <button
                  onClick={() => openWhatsApp(`Hello Innovative Solutions! I would like to order the ${pkg.name} (${pkg.price > 0 ? '$' + pkg.price : 'Custom'}). Please guide me on next steps.`)}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-semibold transition-all inline-flex items-center justify-center gap-1.5 ${
                    pkg.popular
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
          <div className="p-4 sm:p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-white">Feature Comparison Matrix</h3>
              <p className="text-xs text-slate-400">Compare what is included in each package tier</p>
            </div>
            <button
              onClick={() => openWhatsApp("Hello Innovative Solutions! I need a custom package combination for my business.")}
              className="px-3 py-1.5 rounded-lg bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-semibold inline-flex items-center gap-1"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Need custom specifications?</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400">
                  <th className="p-3 font-semibold">Features</th>
                  <th className="p-3 font-semibold">Basic ($199)</th>
                  <th className="p-3 font-semibold text-orange-400">Standard ($399)</th>
                  <th className="p-3 font-semibold">Advanced ($699)</th>
                  <th className="p-3 font-semibold">Custom ($1,200+)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {comparisonFeatures.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40">
                    <td className="p-3 font-medium text-slate-200">{row.name}</td>
                    <td className="p-3">
                      {typeof row.basic === 'boolean' ? (
                        row.basic ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />
                      ) : (
                        <span>{row.basic}</span>
                      )}
                    </td>
                    <td className="p-3 font-semibold text-orange-400 bg-orange-500/5">
                      {typeof row.standard === 'boolean' ? (
                        row.standard ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />
                      ) : (
                        <span>{row.standard}</span>
                      )}
                    </td>
                    <td className="p-3">
                      {typeof row.advanced === 'boolean' ? (
                        row.advanced ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />
                      ) : (
                        <span>{row.advanced}</span>
                      )}
                    </td>
                    <td className="p-3">
                      {typeof row.custom === 'boolean' ? (
                        row.custom ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <XCircle className="w-4 h-4 text-slate-600" />
                      ) : (
                        <span>{row.custom}</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 space-y-4">
        <div className="text-center space-y-1">
          <h3 className="text-lg font-bold text-white">Frequently Asked Questions</h3>
          <p className="text-xs text-slate-400">Everything you need to know about payments, hosting, and domains in Zimbabwe.</p>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <HelpCircle className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>{faq.q}</span>
              </div>
              <p className="text-xs text-slate-400 pl-5.5 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
