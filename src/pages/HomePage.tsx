import React, { useState, useEffect } from 'react';
import { PageType, ServiceItem } from '../types';
import { 
  COMPANY_INFO, 
  PILLARS, 
  SERVICES, 
  WEB_PACKAGES, 
  PROCESS_STEPS,
  PORTFOLIO_ITEMS,
  formatWhatsAppUrl
} from '../data/companyData';
import { Testimonials } from '../components/Testimonials';
import { CompanyStats } from '../components/CompanyStats';
import { 
  ArrowRight, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  Star, 
  TrendingUp, 
  ShieldCheck, 
  Rocket, 
  Users, 
  Sparkles, 
  Zap,
  Play,
  ExternalLink,
  ChevronRight,
  Target,
  Store,
  CodeXml,
  Palette,
  SmartphoneNfc,
  Briefcase,
  LineChart,
  Cpu,
  FileText,
  Clock,
  Layers,
  MessageCircle,
  Building2,
  GraduationCap,
  Wrench,
  Stethoscope,
  Megaphone,
  Share2
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Exact Typing Animation from Screenshot 1 & 2
  const words = ['Software', 'eCommerce', 'Websites', 'Brands', 'Mobile Apps', 'POS Systems'];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFullWord = words[wordIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < currentFullWord.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullWord.slice(0, displayedText.length + 1));
        }, 120);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1800);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentFullWord.slice(0, displayedText.length - 1));
        }, 60);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, wordIndex]);

  // Helper icon lookup
  const getServiceIcon = (iconName: string, className = "w-4 h-4 text-orange-400") => {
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

  const getPillarIcon = (icon: string) => {
    switch (icon) {
      case 'Rocket': return <Rocket className="w-5 h-5 text-orange-400" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-orange-400" />;
      case 'Users': return <Users className="w-5 h-5 text-orange-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-orange-400" />;
      default: return <Sparkles className="w-5 h-5 text-orange-400" />;
    }
  };

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  return (
    <div className="w-full space-y-16 pb-16">
      
      {/* =========================================================================
          HERO SECTION - IDENTICAL TWIN TO SCREENSHOT 1 & 2
         ========================================================================= */}
      <section className="relative overflow-hidden min-h-[600px] sm:min-h-[680px] lg:min-h-[720px] flex flex-col justify-between items-center bg-black border-b border-white/10 pt-12 pb-6 px-4">
        
        {/* Background Video Layer - Tuned to optimal clarity and contrast */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="w-full h-full object-cover opacity-50 filter brightness-95 contrast-110"
          >
            <source 
              src="/videos/web-designers-working-in-zimbabwe-office.mp4" 
              type="video/mp4" 
            />
          </video>
          {/* Authentic Dark Film Overlays matching real site */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        {/* Top spacer */}
        <div className="z-10 w-full"></div>

        {/* Center Hero Content matching Screenshot 1 & 2 */}
        <div className="max-w-4xl mx-auto text-center space-y-5 relative z-10 w-full my-auto">
          
          {/* Top Gold/Orange Subtitle */}
          <div className="text-[11px] sm:text-xs font-bold tracking-[0.25em] text-[#f59e0b] uppercase">
            WE BRING OUR SPECIAL MULTI-DISCIPLINARY APPROACH TO EVERY PROJECT
          </div>

          {/* Dynamic Typing Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            We Build Better{' '}
            <span className="text-[#ea580c] relative inline-block">
              {displayedText}
              <span className="inline-block w-[3px] h-9 sm:h-12 md:h-14 bg-[#ea580c] ml-1 animate-pulse align-middle" />
            </span>
          </h1>

          {/* Centered WhatsApp Hotline Pill Button matching Screenshot 1 & 2 */}
          <div className="pt-2 flex justify-center">
            <button
              onClick={() => openWhatsApp("Hello Innovative Solutions! I am contacting you directly from your website hero.")}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#ea580c] hover:bg-[#c2410c] text-white text-xs sm:text-sm font-bold shadow-lg shadow-orange-500/30 transition-all transform hover:scale-105 active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>0780 699 988</span>
            </button>
          </div>

          {/* Orange Vertical Accent Line descending from button */}
          <div className="pt-2 flex justify-center">
            <div className="w-[2px] h-14 bg-gradient-to-b from-[#ea580c] via-orange-500/50 to-transparent" />
          </div>

        </div>

        {/* Bottom Tagline matching Screenshot 1 & 2 */}
        <div className="relative z-10 w-full text-center pb-2">
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.22em] text-[#f59e0b] uppercase">
            WE’RE A DIGITAL AGENCY. BUT WE’RE ALSO A HUMAN AGENCY. 😃
          </p>
        </div>

      </section>

      {/* =========================================================================
          SECTION 1.5: PERFORMANCE STANDARDS & TECHNICAL GUARANTEE
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-20">
        <div className="bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-bold text-white uppercase tracking-wider">
                Engineering Standards & Client Guarantee
              </span>
            </div>
            <div className="text-[11px] text-slate-400 flex items-center gap-2">
              <span className="text-orange-400 font-semibold">Mutare Tech Hub:</span>
              <span>Shop 3, Badhella Arcade Mall</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Standard 1: Speed */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-orange-500/40 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mb-2.5 text-orange-400">
                <Zap className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-white mb-1">Sub-Second Speed</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Ultra-fast load times optimized for Zimbabwean mobile data (Econet & NetOne) with 99.9% uptime.
              </p>
            </div>

            {/* Standard 2: Offline Resilience */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-orange-500/40 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-2.5 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-white mb-1">Offline Resilience</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                POS and administrative systems continue operating flawlessly during power or internet interruptions.
              </p>
            </div>

            {/* Standard 3: Local Face-to-Face Support */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-orange-500/40 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-2.5 text-blue-400">
                <Users className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-white mb-1">Walk-In Mutare Support</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                No remote run-around. Receive direct in-person technical support, staff training, and system handovers.
              </p>
            </div>

            {/* Standard 4: Rapid 3-5 Day Delivery */}
            <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-orange-500/40 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-2.5 text-purple-400">
                <Sparkles className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold text-white mb-1">3–5 Day Delivery</h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Rapid turnaround with daily WhatsApp project updates and zero unexpected hidden costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CORE DISCIPLINES & SERVICES (FROM FLYER)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold">
            <span>Specialist Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Comprehensive Digital & IT Solutions
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            From Badhella Arcade Mall in Mutare, we engineer end-to-end technology for Zimbabwean businesses.
          </p>
        </div>

        {/* Grid of the 10 Services */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-orange-500/50 transition-all duration-200 group flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    {getServiceIcon(service.iconName || '', "w-4 h-4 text-orange-400")}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-orange-500/80 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {service.number}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-3 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
              </div>

              {/* Action Buttons: Details + Direct WhatsApp Inquiry */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2 mt-4">
                <button
                  onClick={() => onNavigate('services', service.id)}
                  className="text-xs font-semibold text-orange-400 hover:text-orange-300 flex items-center gap-1 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3 h-3" />
                </button>

                <button
                  onClick={() => openWhatsApp(`Hello! I'm interested in learning more about your ${service.title} service.`)}
                  className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 transition-colors"
                  title="Inquire via WhatsApp"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2.3: COMPANY STATS & MEASURABLE IMPACT (RECHARTS)
         ========================================================================= */}
      <CompanyStats onNavigate={onNavigate} />

      {/* =========================================================================
          SECTION 2.5: VERIFIED CLIENT REVIEWS & TESTIMONIALS
         ========================================================================= */}
      <Testimonials onNavigate={onNavigate} />

      {/* =========================================================================
          SECTION 3: PACKAGES & TRANSPARENT PRICING
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold">
            <span>Zimbabwe Web Packages</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Transparent, High-ROI Investment
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
            Choose a tested web package designed for conversion, speed, and local mobile accessibility.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WEB_PACKAGES.map((pkg) => (
            <div 
              key={pkg.id}
              className={`bg-slate-900 rounded-xl p-5 border flex flex-col justify-between relative transition-all duration-200 ${
                pkg.popular 
                  ? 'border-orange-500 shadow-lg shadow-orange-500/10' 
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-orange-500 text-white font-bold text-[10px] uppercase tracking-wider shadow">
                  Most Popular in Mutare
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-white">{pkg.name}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{pkg.bestFor}</p>
                </div>

                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-extrabold text-white">{pkg.price}</span>
                  <span className="text-[11px] text-slate-400">/ once-off</span>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800 pt-3">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-orange-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Order via WhatsApp */}
              <div className="pt-5 mt-4 border-t border-slate-800">
                <button
                  onClick={() => openWhatsApp(`Hello Innovative Solutions! I would like to order the ${pkg.name} package (${pkg.price}).`)}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    pkg.popular
                      ? 'bg-[#ea580c] hover:bg-[#c2410c] text-white shadow-md shadow-orange-500/20'
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Choose Plan on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: RAPID ENGINEERING WORKFLOW & FAST PROPOSAL
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-5">
            <div>
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">How We Deliver Results</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">Our Rapid 4-Step Engineering Workflow</h2>
              <p className="text-xs text-slate-400 mt-1 max-w-xl">
                From initial idea to live production deployment with hands-on Mutare staff training and lifetime assistance.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('quote')}
                className="px-4 py-2 rounded-full bg-orange-600 hover:bg-orange-500 text-white text-xs font-bold transition-all shadow-md shadow-orange-500/20 flex items-center gap-1.5"
              >
                <span>Hire Us Today</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 4 Step Process Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 relative group hover:border-orange-500/40 transition-colors">
              <span className="text-2xl font-black text-slate-800 group-hover:text-orange-500/30 transition-colors font-mono">01</span>
              <h3 className="text-xs font-bold text-white mt-1">Consultation & Strategy</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Meet us at Badhella Arcade Mall or connect on WhatsApp. We define your goals, specs, and timeline with transparent pricing.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 relative group hover:border-orange-500/40 transition-colors">
              <span className="text-2xl font-black text-slate-800 group-hover:text-orange-500/30 transition-colors font-mono">02</span>
              <h3 className="text-xs font-bold text-white mt-1">UI/UX & Architecture</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                We craft modern responsive interfaces, multi-currency pricing models (USD/ZiG), and offline database schemas.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 relative group hover:border-orange-500/40 transition-colors">
              <span className="text-2xl font-black text-slate-800 group-hover:text-orange-500/30 transition-colors font-mono">03</span>
              <h3 className="text-xs font-bold text-white mt-1">Testing & Deployment</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                Live domain setup, SSL security certificates, POS hardware calibration (thermal printers & scanners), and WhatsApp links.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 relative group hover:border-orange-500/40 transition-colors">
              <span className="text-2xl font-black text-slate-800 group-hover:text-orange-500/30 transition-colors font-mono">04</span>
              <h3 className="text-xs font-bold text-white mt-1">Staff Training & Support</h3>
              <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                In-person walkthroughs for your team, user manuals, and direct hotline access whenever you need updates or help.
              </p>
            </div>
          </div>

          {/* Interactive Fast Inquiry Banner */}
          <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-orange-950/30 via-slate-950 to-slate-950 border border-orange-500/25 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center shrink-0 text-orange-400">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-white">Have a Project or Tenders in Mind?</h4>
                <p className="text-[11px] text-slate-400">
                  Talk directly to our lead developer & technical consultants in Mutare. Fast quotes provided within 2 hours.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => openWhatsApp("Hello Innovative Solutions! I have a project inquiry and would like to request a quick quote.")}
                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-950/40 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>WhatsApp 0780 699 988</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: MUTARE OFFICE LOCATION & DIRECTORY (FROM FLYER)
         ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold">
              <MapPin className="w-3 h-3" />
              <span>Mutare Headquarters & Office</span>
            </div>

            <h2 className="text-2xl font-bold text-white">
              Visit Us at Badhella Arcade Mall, Mutare
            </h2>

            <p className="text-xs text-slate-300 leading-relaxed">
              We welcome walk-in consultations, POS hardware demonstrations, and direct technical briefings at our physical office in Mutare.
            </p>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4 text-orange-500 shrink-0" />
                <span><strong>Shop 3, Badhella Arcade Mall</strong> (Beside Easy Go Driving School), Mutare</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500 shrink-0" />
                <span>Monday – Friday: 8:00 AM – 5:00 PM | Saturday: 8:00 AM – 1:00 PM</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <span>Direct Hotlines: <strong>0780 699 988</strong> / <strong>0771 445 642</strong></span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <button
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
              >
                <span>Full Contact & Directions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => openWhatsApp("Hello Innovative Solutions! I would like to schedule an in-person meeting at your Shop 3 office.")}
                className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Book Meeting on WhatsApp</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-950 border border-slate-800 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-orange-500" />
              <span>Why Choose Innovative Solutions?</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {PILLARS.map((pillar, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-900 border border-slate-800 space-y-1">
                  <div className="font-bold text-orange-400 flex items-center gap-1.5">
                    {getPillarIcon(pillar.icon)}
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
