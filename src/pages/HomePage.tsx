import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import {
  SERVICES,
  WEB_PACKAGES,
  REAL_CLIENTS,
  TESTIMONIALS,
  formatWhatsAppUrl
} from '../data/companyData';
import {
  ArrowRight,
  MapPin,
  Users,
  Sparkles,
  Zap,
  Target,
  Store,
  CodeXml,
  Palette,
  SmartphoneNfc,
  Briefcase,
  LineChart,
  Cpu,
  Clock,
  MessageCircle,
  Megaphone,
  Share2,
  CheckCircle2,
  Star
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const words = ['Software', 'eCommerce', 'Websites', 'Brands', 'Mobile Apps', 'POS Systems'];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullWord = words[wordIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting) {
      if (displayedText.length < currentFullWord.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullWord.slice(0, displayedText.length + 1));
        }, 115);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullWord.slice(0, displayedText.length - 1));
        }, 55);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, wordIndex]);

  const getServiceIcon = (iconName: string, className = 'w-5 h-5 text-[#FF932E]') => {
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

  // Curated homepage previews — full catalogs live on /services, /clients, /packages, /about, /contact
  const featuredServices = SERVICES.slice(0, 6);
  const featuredReviews = TESTIMONIALS.slice(0, 3);

  const standards = [
    {
      icon: <Zap className="w-5 h-5 text-[#FF932E]" />,
      title: 'Sub-Second Speed',
      desc: 'Ultra-fast load times optimized for Zimbabwean mobile data (Econet & NetOne) with 99.9% uptime.'
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-[#FF932E]" />,
      title: 'Offline Resilience',
      desc: 'POS and administrative systems continue operating flawlessly during power or internet interruptions.'
    },
    {
      icon: <Users className="w-5 h-5 text-[#FF932E]" />,
      title: 'Walk-In Mutare Support',
      desc: 'No remote run-around. Receive direct in-person technical support, staff training, and system handovers.'
    },
    {
      icon: <Clock className="w-5 h-5 text-[#FF932E]" />,
      title: '3–5 Day Delivery',
      desc: 'Rapid turnaround with daily WhatsApp project updates and zero unexpected hidden costs.'
    }
  ];

  const keyStats = [
    { value: '68+', label: 'Projects Completed' },
    { value: '52+', label: 'Clients Served' },
    { value: '4,850+', label: 'Customer Hours Saved / Yr' },
    { value: '99.8%', label: 'System Reliability' }
  ];

  return (
    <div className="w-full bg-black text-neutral-100">
      {/* =====================================================================
          HERO SECTION — FULL-BLEED CINEMATIC AGENCY HERO
         ===================================================================== */}
      <section className="relative overflow-hidden min-h-[660px] lg:min-h-[780px] flex flex-col justify-between items-center bg-black pt-16 pb-10 px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full h-full object-cover opacity-40 filter brightness-90 contrast-110"
          >
            <source
              src="/videos/web-designers-working-in-zimbabwe-office.mp4"
              type="video/mp4"
            />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/45 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(0,0,0,0.85)_100%)]" />
        </div>

        <div className="z-10 w-full" />

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10 w-full my-auto py-8">
          <p className="text-[11px] sm:text-xs font-display font-medium tracking-[0.28em] text-[#FF932E] uppercase">
            We Bring Our Special Multi-Disciplinary Approach to Every Project
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-[76px] font-display font-semibold text-white tracking-tight leading-[1.08]">
            We Build Better{' '}
            <span className="text-brand-gradient relative inline-block">
              {displayedText}
              <span className="inline-block w-[3px] h-9 sm:h-14 lg:h-16 bg-[#FF932E] ml-1 animate-pulse align-middle" />
            </span>
          </h1>

          <div className="pt-3 flex flex-wrap items-center justify-center gap-3.5">
            <button
              onClick={() =>
                openWhatsApp('Hello Innovative Solutions! I am contacting you directly from your website.')
              }
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-brand-gradient text-white text-xs sm:text-sm font-semibold tracking-wide shadow-xl shadow-black/50 transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>0713 475 131 (WhatsApp & Calls)</span>
            </button>

            <button
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-medium tracking-wide transition-colors cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-4 h-4 text-[#FF932E]" />
            </button>
          </div>

          <div className="pt-4 flex justify-center">
            <div className="w-px h-14 bg-gradient-to-b from-[#FF932E] via-[#FF932E]/40 to-transparent" />
          </div>

          <p className="text-[11px] sm:text-xs font-display font-medium tracking-[0.26em] text-neutral-300 uppercase">
            We’re a Digital Agency. But We’re Also a Human Agency.
          </p>
        </div>

        {/* Client Showcase Ticker */}
        <div className="relative z-10 w-full max-w-[1680px] mx-auto pt-8 border-t border-white/10">
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="text-[11px] font-display uppercase tracking-[0.22em] text-neutral-400">
              Trusted by Real Organizations Across Mutare & Zimbabwe
            </span>
            <button
              onClick={() => onNavigate('portfolio')}
              className="text-xs font-medium text-[#FF932E] hover:text-[#FFA24A] inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>View All {REAL_CLIENTS.length} Clients</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-hidden relative [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="animate-marquee gap-4 py-1">
              {[...REAL_CLIENTS, ...REAL_CLIENTS].map((client, idx) => (
                <button
                  key={`${client.id}-${idx}`}
                  onClick={() => onNavigate('portfolio')}
                  className="shrink-0 flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#111111]/90 border border-white/10 hover:border-[#FF932E]/50 transition-colors cursor-pointer group"
                >
                  {client.image && (
                    <img
                      src={client.image}
                      alt={client.name}
                      className="w-9 h-9 rounded-lg object-cover border border-white/10 shrink-0"
                    />
                  )}
                  <div className="text-left">
                    <div className="text-xs font-semibold text-white group-hover:text-[#FF932E] transition-colors whitespace-nowrap">
                      {client.name}
                    </div>
                    <div className="text-[11px] text-neutral-400 whitespace-nowrap">
                      {client.categoryLabel}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 1: ENGINEERING STANDARDS & ABOUT TEASER (CHARCOAL BAND)
         ===================================================================== */}
      <section className="relative bg-[#111111] clip-diagonal-top pt-24 pb-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Full-Service Digital & IT Studio
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white tracking-tight">
                Engineering Standards & Client Guarantee
              </h2>
            </div>
            <button
              onClick={() => onNavigate('about')}
              className="self-start md:self-auto px-6 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 text-xs sm:text-sm font-medium text-white inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>More About Us</span>
              <ArrowRight className="w-4 h-4 text-[#FF932E]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {standards.map((item, idx) => (
              <div
                key={idx}
                className="p-7 rounded-2xl bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/40 transition-colors space-y-4"
              >
                <div className="w-11 h-11 rounded-full bg-black border border-[#FF932E]/30 flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-lg font-display font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Compact KPI Impact Strip linking to /about */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            {keyStats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl sm:text-4xl font-display font-semibold text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-neutral-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: FEATURED SERVICES PREVIEW → /services (BLACK BAND)
         ===================================================================== */}
      <section className="bg-black py-24 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                What We Do
              </p>
              <h2 className="text-3xl sm:text-5xl font-display font-semibold text-white tracking-tight">
                Comprehensive Digital & IT Solutions
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                From Badhella Arcade Mall in Mutare, we deliver 10 core digital, software, and retail POS disciplines for Zimbabwean enterprises.
              </p>
            </div>
            <button
              onClick={() => onNavigate('services')}
              className="self-start md:self-auto px-6 py-3 rounded-full bg-brand-gradient text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-transform hover:scale-[1.02] cursor-pointer shrink-0"
            >
              <span>Explore All {SERVICES.length} Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="group bg-[#111111] border border-white/[0.08] hover:border-[#FF932E]/50 rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-brand-gradient opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-11 h-11 rounded-full bg-black border border-white/10 group-hover:border-[#FF932E]/40 flex items-center justify-center transition-colors">
                      {getServiceIcon(service.iconName || '', 'w-5 h-5 text-[#FF932E]')}
                    </div>
                    <span className="text-xs font-display font-medium text-neutral-500 group-hover:text-[#FF932E] transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-semibold text-white group-hover:text-[#FF932E] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-6 border-t border-white/[0.08] flex items-center justify-between">
                  <button
                    onClick={() => onNavigate('services', service.id)}
                    className="text-xs font-semibold text-neutral-200 hover:text-[#FF932E] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Discover More</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#FF932E]" />
                  </button>

                  <button
                    onClick={() =>
                      openWhatsApp(`Hello! I'm interested in learning more about your ${service.title} service.`)
                    }
                    className="w-8 h-8 rounded-full bg-white/[0.05] hover:bg-[#25D366]/20 text-neutral-400 hover:text-[#25D366] flex items-center justify-center transition-colors cursor-pointer"
                    title="Inquire via WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: PACKAGES OVERVIEW → /packages (CHARCOAL BAND)
         ===================================================================== */}
      <section className="bg-[#111111] py-24 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Transparent Investment
              </p>
              <h2 className="text-3xl sm:text-5xl font-display font-semibold text-white tracking-tight">
                Zimbabwe Web Packages
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Fixed, upfront pricing in USD or ZiG — with zero hidden subscription traps.
              </p>
            </div>
            <button
              onClick={() => onNavigate('packages')}
              className="self-start md:self-auto px-6 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 text-xs sm:text-sm font-medium text-white inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              <span>Compare All Packages & FAQ</span>
              <ArrowRight className="w-4 h-4 text-[#FF932E]" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WEB_PACKAGES.map((pkg) => {
              const isCustom = pkg.price === 0;
              return (
                <div
                  key={pkg.id}
                  onClick={() => onNavigate('packages')}
                  className={`rounded-2xl p-7 flex flex-col justify-between cursor-pointer transition-all ${
                    pkg.popular
                      ? 'bg-[#181818] border border-[#FF932E]'
                      : 'bg-[#161616] border border-white/[0.08] hover:border-white/25'
                  }`}
                >
                  <div className="space-y-3">
                    {pkg.popular && (
                      <span className="inline-block px-3 py-0.5 rounded-full bg-brand-gradient text-white text-[10px] font-display font-semibold uppercase tracking-[0.16em]">
                        Most Popular
                      </span>
                    )}
                    <h3 className="text-lg font-display font-semibold text-white">{pkg.name}</h3>
                    <div className="text-3xl font-display font-semibold text-[#FF932E]">
                      {isCustom ? 'Custom Quote' : `$${pkg.price}`}
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-xs text-neutral-300">
                    <span>{pkg.deliveryTime}</span>
                    <span className="text-[#FF932E] inline-flex items-center gap-1 font-medium">
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: FEATURED CLIENT REVIEWS → /clients (BLACK BAND)
         ===================================================================== */}
      <section className="bg-black py-24 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Verified Client Proof
              </p>
              <h2 className="text-3xl sm:text-5xl font-display font-semibold text-white tracking-tight">
                Trusted by Zimbabwean Leaders
              </h2>
            </div>
            <button
              onClick={() => onNavigate('portfolio')}
              className="self-start md:self-auto px-6 py-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 text-xs sm:text-sm font-medium text-white inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
            >
              <span>View All 11 Clients & Reviews</span>
              <ArrowRight className="w-4 h-4 text-[#FF932E]" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredReviews.map((review) => (
              <div
                key={review.id}
                className="bg-[#111111] border border-white/[0.08] rounded-2xl p-7 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-0.5 text-[#FF932E]">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FF932E]" />
                    ))}
                  </div>
                  <p className="text-sm text-neutral-300 leading-relaxed">“{review.content}”</p>
                </div>
                <div className="pt-4 border-t border-white/[0.08]">
                  <div className="text-sm font-display font-semibold text-white">
                    {review.clientName}
                  </div>
                  <div className="text-xs text-[#FF932E] mt-0.5">{review.company}</div>
                  <div className="text-xs text-neutral-500">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: FINAL PROJECT CTA → /quote & /contact (CHARCOAL BAND)
         ===================================================================== */}
      <section className="bg-[#111111] py-20">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="rounded-3xl bg-black border border-[#FF932E]/50 p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Ready to Start Your Project?
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
                Let’s Build Something Exceptional Together
              </h2>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
                Visit us at <strong className="text-neutral-200">Shop 3, Badhella Arcade Mall, Mutare</strong> or generate an instant itemized PDF quotation online.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => onNavigate('quote')}
                className="px-7 py-3.5 rounded-full bg-brand-gradient text-white text-xs sm:text-sm font-semibold tracking-wide inline-flex items-center gap-2 transition-transform hover:scale-[1.02] cursor-pointer"
              >
                <span>Get a Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-7 py-3.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#FF932E]" />
                <span>Contact & Directions</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
