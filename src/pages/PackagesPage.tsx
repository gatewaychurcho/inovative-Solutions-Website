import React, { useState } from 'react';
import { PageType } from '../types';
import { WEB_PACKAGES, SPECIALIZED_PACKAGES, FAQS, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import {
  Check,
  X,
  Clock,
  MessageCircle,
  Plus,
  Minus
} from 'lucide-react';

interface PackagesPageProps {
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({ onNavigate }) => {
  const [selectedCurrency, setSelectedCurrency] = useState<'USD' | 'ZWG'>('USD');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const rate = 27.5;

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  const formatPrice = (usd: number) => {
    if (usd === 0) return 'Custom Quote';
    if (selectedCurrency === 'USD') return `$${usd}`;
    return `ZiG ${(usd * rate).toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  };

  const comparisonFeatures = [
    { name: 'Number of Pages', basic: 'Up to 5 Pages', standard: 'Up to 10 Pages', advanced: 'Unlimited Pages', custom: 'Bespoke' },
    { name: 'Mobile & Tablet Optimization', basic: true, standard: true, advanced: true, custom: true },
    { name: 'Content Management (CMS)', basic: false, standard: true, advanced: true, custom: true },
    { name: 'E-Commerce Shopping Cart', basic: false, standard: false, advanced: true, custom: true },
    { name: 'Local Payments (EcoCash/Paynow)', basic: false, standard: 'Add-on', advanced: true, custom: true },
    { name: 'Interactive Contact & Quote Forms', basic: true, standard: true, advanced: true, custom: true },
    { name: 'Google Analytics 4 Tracking', basic: false, standard: true, advanced: true, custom: true },
    { name: 'Google Business Profile Setup', basic: false, standard: true, advanced: true, custom: true },
    { name: 'Search Engine Optimization (SEO)', basic: 'Basic', standard: 'Full SEO Suite', advanced: 'Advanced Indexing', custom: 'Enterprise' },
    { name: 'POS System Integration', basic: false, standard: false, advanced: 'Catalog Sync', custom: 'Full 2-Way Sync' },
    { name: 'Turnaround Time', basic: '3-5 Days', standard: '5-8 Days', advanced: '10-14 Days', custom: 'Custom Schedule' },
    { name: 'Technical Support Included', basic: '1 Month', standard: '2 Months', advanced: '3 Months VIP', custom: 'Dedicated SLA' }
  ];

  return (
    <div className="w-full bg-black text-neutral-100">
      <PageHeaderBanner
        currentPage="packages"
        badge="Fixed Pricing • No Hidden Costs"
        title="Web Design & Digital"
        highlightedWord="Packages"
        subtitle="High quality, affordable online solutions tailored for Zimbabwean businesses, retail shops, and corporate enterprises."
        onNavigate={onNavigate}
      />

      {/* Main Web Packages */}
      <section className="bg-black py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Website Design Tiers
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
                Choose Your Package
              </h2>
            </div>

            {/* Currency Switcher */}
            <div className="inline-flex items-center gap-1 p-1 bg-[#111111] border border-white/10 rounded-full text-xs font-medium self-start sm:self-auto">
              <button
                onClick={() => setSelectedCurrency('USD')}
                className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer ${
                  selectedCurrency === 'USD'
                    ? 'bg-brand-gradient text-white font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                USD ($)
              </button>
              <button
                onClick={() => setSelectedCurrency('ZWG')}
                className={`px-4 py-1.5 rounded-full transition-colors cursor-pointer ${
                  selectedCurrency === 'ZWG'
                    ? 'bg-brand-gradient text-white font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                ZiG (ZWG)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WEB_PACKAGES.map((pkg) => {
              const isCustom = pkg.price === 0;
              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between transition-all relative ${
                    pkg.popular
                      ? 'bg-[#161616] border border-[#FF932E] shadow-2xl shadow-black/60'
                      : 'bg-[#111111] border border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-gradient text-white text-[10px] font-display font-semibold tracking-[0.16em] uppercase whitespace-nowrap">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-display font-semibold text-white">{pkg.name}</h3>
                    <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed min-h-[40px]">
                      {pkg.description}
                    </p>

                    <div className="my-5 flex items-baseline gap-2.5">
                      <span className="text-3xl sm:text-4xl font-display font-semibold text-white">
                        {formatPrice(pkg.price)}
                      </span>
                      {pkg.originalPrice && selectedCurrency === 'USD' && (
                        <span className="text-sm text-neutral-500 line-through">
                          ${pkg.originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-[#FF932E] font-medium pb-4 mb-4 border-b border-white/10">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Delivery: {pkg.deliveryTime}</span>
                    </div>

                    <ul className="space-y-2.5 text-xs sm:text-[13px] text-neutral-300">
                      {pkg.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-[#FF932E] shrink-0 mt-0.5" />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <button
                      onClick={() =>
                        openWhatsApp(
                          `Hello Innovative Solutions! I would like to order the ${pkg.name} (${
                            !isCustom ? '$' + pkg.price : 'Custom Quote'
                          }). Please guide me on next steps.`
                        )
                      }
                      className={`w-full py-3 px-4 rounded-full text-xs font-semibold transition-all inline-flex items-center justify-center gap-2 cursor-pointer ${
                        pkg.popular
                          ? 'bg-brand-gradient text-white'
                          : 'bg-white/[0.07] hover:bg-white/[0.14] text-white border border-white/10'
                      }`}
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{isCustom ? 'Request Custom Quote' : 'Order on WhatsApp'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Specialized Packages (already defined in companyData.ts!) */}
      <section className="bg-[#111111] py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
              Specialized Add-On Suites
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
              POS, Branding & Digital Growth Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIALIZED_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-4">
                  <div>
                    <h3 className="text-base font-display font-semibold text-white">{pkg.title}</h3>
                    <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">{pkg.tagline}</p>
                  </div>

                  <div className="pb-4 border-b border-white/10">
                    <span className="text-3xl font-display font-semibold text-[#FF932E]">
                      {formatPrice(pkg.price)}
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-neutral-300">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#FF932E] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    onClick={() =>
                      openWhatsApp(
                        `Hello Innovative Solutions! I am interested in the ${pkg.title} ($${pkg.price}).`
                      )
                    }
                    className="w-full py-2.5 px-4 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#FF932E]" />
                    <span>Inquire on WhatsApp</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="bg-black py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="bg-[#111111] border border-white/10 rounded-2xl overflow-hidden">
            <div className="p-6 sm:p-8 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-display font-semibold text-white">
                  Feature Comparison Matrix
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                  Compare what is included in each web package tier
                </p>
              </div>
              <button
                onClick={() =>
                  openWhatsApp('Hello Innovative Solutions! I need a custom package combination for my business.')
                }
                className="px-5 py-2.5 rounded-full bg-[#FF932E]/15 border border-[#FF932E]/40 text-[#FF932E] hover:bg-[#FF932E]/25 text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Need custom specifications?</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-black border-b border-white/10 text-neutral-400 font-display">
                    <th className="p-4 font-semibold">Features</th>
                    <th className="p-4 font-semibold">Basic ({formatPrice(199)})</th>
                    <th className="p-4 font-semibold text-[#FF932E]">Standard ({formatPrice(399)})</th>
                    <th className="p-4 font-semibold">Advanced ({formatPrice(599)})</th>
                    <th className="p-4 font-semibold">Custom Quote</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-neutral-300">
                  {comparisonFeatures.map((row, idx) => (
                    <tr key={idx} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-medium text-neutral-200">{row.name}</td>
                      <td className="p-4">
                        {typeof row.basic === 'boolean' ? (
                          row.basic ? <Check className="w-4 h-4 text-[#FF932E]" /> : <X className="w-4 h-4 text-neutral-700" />
                        ) : (
                          <span>{row.basic}</span>
                        )}
                      </td>
                      <td className="p-4 font-medium text-[#FF932E] bg-[#FF932E]/[0.04]">
                        {typeof row.standard === 'boolean' ? (
                          row.standard ? <Check className="w-4 h-4 text-[#FF932E]" /> : <X className="w-4 h-4 text-neutral-700" />
                        ) : (
                          <span>{row.standard}</span>
                        )}
                      </td>
                      <td className="p-4">
                        {typeof row.advanced === 'boolean' ? (
                          row.advanced ? <Check className="w-4 h-4 text-[#FF932E]" /> : <X className="w-4 h-4 text-neutral-700" />
                        ) : (
                          <span>{row.advanced}</span>
                        )}
                      </td>
                      <td className="p-4">
                        {typeof row.custom === 'boolean' ? (
                          row.custom ? <Check className="w-4 h-4 text-[#FF932E]" /> : <X className="w-4 h-4 text-neutral-700" />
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
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="bg-[#111111] py-20">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-10">
          <div className="text-center space-y-2.5">
            <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
              Questions & Answers
            </p>
            <h3 className="text-3xl font-display font-semibold text-white">
              Frequently Asked Questions
            </h3>
            <p className="text-sm text-neutral-400">
              Everything you need to know about payments, hosting, and domains in Zimbabwe.
            </p>
          </div>

          <div className="space-y-3.5">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl bg-[#181818] border transition-colors ${
                    isOpen ? 'border-[#FF932E]' : 'border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-display font-medium text-white">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                        isOpen
                          ? 'bg-brand-gradient text-white'
                          : 'bg-black border border-[#FF932E]/40 text-[#FF932E]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-4 border-t border-white/[0.06] text-sm text-neutral-300 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
