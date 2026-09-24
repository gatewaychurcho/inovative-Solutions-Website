import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { SERVICES, COMPANY_INFO, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { Toast } from '../components/Toast';
import { AnimatedCheck } from '../components/AnimatedCheck';
import { 
  Calculator, 
  CheckCircle2, 
  ArrowRight, 
  Phone, 
  MessageCircle, 
  ShieldCheck, 
  Copy, 
  Check, 
  FileText,
  RotateCcw
} from 'lucide-react';

interface QuotePageProps {
  initialServiceId?: string;
  onNavigate: (page: PageType) => void;
}

export const QuotePage: React.FC<QuotePageProps> = ({ 
  initialServiceId, 
  onNavigate 
}) => {
  // Step tracking
  const [selectedServices, setSelectedServices] = useState<string[]>(
    initialServiceId ? [initialServiceId] : ['web-development']
  );
  const [websiteTier, setWebsiteTier] = useState<string>('standard');
  const [needsEcommerce, setNeedsEcommerce] = useState<boolean>(false);
  const [needsPosHardware, setNeedsPosHardware] = useState<boolean>(false);
  const [posCounters, setPosCounters] = useState<number>(1);
  const [needsBranding, setNeedsBranding] = useState<boolean>(false);
  const [timeline, setTimeline] = useState<string>('standard');

  // Contact details
  const [clientName, setClientName] = useState<string>('');
  const [businessName, setBusinessName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Submission state
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [quoteId, setQuoteId] = useState<string>('');
  const [showToast, setShowToast] = useState<boolean>(false);

  useEffect(() => {
    if (initialServiceId && !selectedServices.includes(initialServiceId)) {
      setSelectedServices(prev => [...prev, initialServiceId]);
    }
  }, [initialServiceId]);

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== id));
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // Calculate live dynamic estimate
  const calculateEstimate = () => {
    let total = 0;

    if (selectedServices.includes('web-development')) {
      if (websiteTier === 'basic') total += 199;
      else if (websiteTier === 'standard') total += 399;
      else if (websiteTier === 'advanced') total += 599;
      else if (websiteTier === 'custom') total += 850;
    }

    if (selectedServices.includes('pos-installation')) {
      total += 249 + (posCounters - 1) * 90;
      if (needsPosHardware) total += 180 * posCounters;
    }

    if (selectedServices.includes('small-marketing')) total += 180;
    if (selectedServices.includes('grand-marketing')) total += 450;
    if (selectedServices.includes('digital-marketing')) total += 250;
    if (selectedServices.includes('social-media-management')) total += 190;
    if (selectedServices.includes('analytics')) total += 120;
    if (selectedServices.includes('business-management')) total += 220;
    if (selectedServices.includes('software-development')) total += 600;

    if (selectedServices.includes('graphics-design') || needsBranding) {
      total += 140;
    }

    if (needsEcommerce && websiteTier !== 'advanced' && websiteTier !== 'custom') {
      total += 150;
    }

    if (timeline === 'urgent') {
      total = Math.round(total * 1.2);
    }

    return total;
  };

  const estimatedTotal = calculateEstimate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !phone) return;

    const newId = `IS-${Math.floor(100000 + Math.random() * 900000)}`;
    setQuoteId(newId);
    setSubmitted(true);
    setShowToast(true);

    const summary = `
*QUOTATION REQUEST - INNOVATIVE SOLUTIONS*
Quote Reference: #${newId}
Client Name: ${clientName}
Business Name: ${businessName || 'N/A'}
Contact Phone: ${phone}
Email: ${email || 'N/A'}

*Selected Disciplines:*
${selectedServices.map(id => `• ${SERVICES.find(s => s.id === id)?.title || id}`).join('\n')}

Estimated Project Cost: $${estimatedTotal} USD
Timeline: ${timeline.toUpperCase()}
Notes: ${notes || 'None provided'}

Office: Shop 3, Badhella Arcade Mall, Mutare
Hotlines: 0780 699 988 / 0771 445 642
    `.trim();

    window.open(formatWhatsAppUrl(summary), '_blank');
    window.scrollTo({ top: 150, behavior: 'smooth' });
  };

  const quoteSummaryText = `
*QUOTATION REQUEST - INNOVATIVE SOLUTIONS*
Quote Reference: #${quoteId || 'NEW'}
Client Name: ${clientName}
Business Name: ${businessName || 'N/A'}
Contact Phone: ${phone}
Email: ${email || 'N/A'}

*Selected Disciplines:*
${selectedServices.map(id => `• ${SERVICES.find(s => s.id === id)?.title || id}`).join('\n')}

Estimated Project Cost: $${estimatedTotal} USD
Timeline: ${timeline.toUpperCase()}
Notes: ${notes || 'None provided'}

Office: Shop 3, Badhella Arcade Mall, Mutare
Hotlines: 0780 699 988 / 0771 445 642
  `.trim();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(quoteSummaryText);
    setCopied(true);
    setShowToast(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sendToWhatsApp = () => {
    window.open(formatWhatsAppUrl(quoteSummaryText), '_blank');
  };

  return (
    <div className="w-full space-y-12 pb-16">
      
      {/* Background Video Header Banner */}
      <PageHeaderBanner
        currentPage="quote"
        badge="Instant Cost Calculation"
        title="Interactive Project"
        highlightedWord="Cost Estimator"
        subtitle="Configure your exact service requirements and receive an immediate transparent cost estimate for deployment in Zimbabwe."
        onNavigate={onNavigate}
      />

      {/* Main Estimator & Quote Form Container */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {!submitted ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            
            {/* Left Column: Step-by-Step Configuration */}
            <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6 shadow-xl">
              
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* STEP 1: Core Services Selection */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center">1</span>
                      <span>Select Services Required</span>
                    </h3>
                    <span className="text-[11px] text-orange-400 font-semibold">{selectedServices.length} selected</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {SERVICES.map((s) => {
                      const isSelected = selectedServices.includes(s.id);
                      return (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => toggleService(s.id)}
                          className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                            isSelected
                              ? 'bg-slate-950 border-orange-500 text-white shadow-sm'
                              : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                            isSelected ? 'bg-orange-500 text-white' : 'border border-slate-700'
                          }`}>
                            {isSelected && <Check className="w-3 h-3" />}
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-200">{s.title}</div>
                            <div className="text-[10px] text-slate-500 line-clamp-1">{s.shortDesc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* STEP 2: Website / POS Specific Preferences */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2.5">
                    <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center">2</span>
                    <span>Project Scope & Preferences</span>
                  </h3>

                  {/* Web Tier Selector if Web Selected */}
                  {selectedServices.includes('web-development') && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300">Website Package Tier:</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: 'basic', label: 'Basic ($199)', desc: 'Up to 5 Pages' },
                          { id: 'standard', label: 'Standard ($399)', desc: 'Up to 10 Pages' },
                          { id: 'advanced', label: 'Advanced ($599)', desc: 'E-Commerce' },
                          { id: 'custom', label: 'Enterprise', desc: 'Bespoke' }
                        ].map((tier) => (
                          <button
                            key={tier.id}
                            type="button"
                            onClick={() => setWebsiteTier(tier.id)}
                            className={`p-2 rounded-xl border text-center transition-all ${
                              websiteTier === tier.id
                                ? 'bg-orange-500/10 border-orange-500 text-white'
                                : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                            }`}
                          >
                            <div className="text-xs font-semibold">{tier.label}</div>
                            <div className="text-[10px] text-slate-500">{tier.desc}</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* POS Options if POS Selected */}
                  {selectedServices.includes('pos-installation') && (
                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5">
                      <div className="text-xs font-semibold text-orange-400">Point of Sale (POS) Details</div>
                      
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <label className="text-xs text-slate-300">Cashier Counters / Stations:</label>
                        <div className="flex items-center gap-1.5">
                          {[1, 2, 3, 4, 5].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => setPosCounters(num)}
                              className={`w-6 h-6 rounded text-xs font-semibold ${
                                posCounters === num
                                  ? 'bg-orange-500 text-white'
                                  : 'bg-slate-900 border border-slate-700 text-slate-400'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="needsHardwareCheck"
                          checked={needsPosHardware}
                          onChange={(e) => setNeedsPosHardware(e.target.checked)}
                          className="w-3.5 h-3.5 rounded text-orange-500 accent-orange-500"
                        />
                        <label htmlFor="needsHardwareCheck" className="text-xs text-slate-300 cursor-pointer">
                          Include thermal receipt printer and barcode scanner hardware sourcing
                        </label>
                      </div>
                    </div>
                  )}

                  {/* Add-ons checkboxes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={needsEcommerce}
                        onChange={(e) => setNeedsEcommerce(e.target.checked)}
                        className="w-3.5 h-3.5 rounded text-orange-500 accent-orange-500"
                      />
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Local Payment Gateway</div>
                        <div className="text-[10px] text-slate-400">EcoCash, Paynow & Visa/Mastercard</div>
                      </div>
                    </label>

                    <label className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={needsBranding}
                        onChange={(e) => setNeedsBranding(e.target.checked)}
                        className="w-3.5 h-3.5 rounded text-orange-500 accent-orange-500"
                      />
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Branding & Flyer Design</div>
                        <div className="text-[10px] text-slate-400">Vector Logo, business cards & flyers</div>
                      </div>
                    </label>
                  </div>

                  {/* Delivery Timeline */}
                  <div className="space-y-1.5 pt-1">
                    <label className="text-xs font-medium text-slate-300">Target Launch Timeline:</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'urgent', label: 'Urgent (1-3 Days)', note: '+20% Rush' },
                        { id: 'standard', label: 'Standard (5-8 Days)', note: 'Regular' },
                        { id: 'flexible', label: 'Flexible (2-3 Weeks)', note: 'Phased' }
                      ].map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTimeline(t.id)}
                          className={`p-2 rounded-xl border text-center transition-all ${
                            timeline === t.id
                              ? 'bg-orange-500/10 border-orange-500 text-white font-semibold'
                              : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700 text-xs'
                          }`}
                        >
                          <div className="text-xs">{t.label}</div>
                          <div className="text-[10px] text-slate-500">{t.note}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* STEP 3: Contact & Business Details */}
                <div className="space-y-3 pt-3 border-t border-slate-800">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-2.5">
                    <span className="w-5 h-5 rounded-full bg-orange-500 text-white font-mono text-[11px] font-bold flex items-center justify-center">3</span>
                    <span>Your Contact Details</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. John Moyo"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Business / Company Name</label>
                      <input
                        type="text"
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="e.g. Apex Hardware"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Phone Number (WhatsApp) *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0780 699 988"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-slate-300">Email Address</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. client@gmail.com"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">Specific Requirements</label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about your products or current challenges..."
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                    />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex justify-end">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md shadow-emerald-600/20 inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Generate & Send Quote to WhatsApp</span>
                  </button>
                </div>

              </form>
            </div>

            {/* Right Column: Live Dynamic Cost Card */}
            <div className="lg:col-span-4 sticky top-24 space-y-3">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
                
                <div className="border-b border-slate-800 pb-3">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-orange-400">
                    Live Calculation
                  </div>
                  <h3 className="text-base font-bold text-white mt-0.5">Project Estimate</h3>
                </div>

                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 text-center space-y-1">
                  <div className="text-[11px] text-slate-400">Estimated Investment</div>
                  <div className="text-2xl sm:text-3xl font-bold text-white">
                    ${estimatedTotal}
                    <span className="text-xs text-slate-400 font-normal">.00 USD</span>
                  </div>
                  <div className="text-[10px] text-emerald-400 font-medium pt-0.5">
                    Transparent pricing • Full handover
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="font-semibold text-slate-300">Selected Disciplines:</div>
                  <ul className="space-y-1 text-slate-400">
                    {selectedServices.map(id => {
                      const s = SERVICES.find(item => item.id === id);
                      return (
                        <li key={id} className="flex items-center gap-1.5 text-[11px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                          <span className="text-slate-200">{s?.title || id}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="p-2.5 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-300 text-[11px] leading-relaxed space-y-0.5">
                  <div className="font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
                    <span>Price Guarantee</span>
                  </div>
                  <p className="text-slate-400 text-[10px]">
                    All quotes are valid for 30 days and backed by direct local support in Mutare.
                  </p>
                </div>

                <div className="pt-1 text-center text-xs text-slate-400 space-y-1">
                  <div>Prefer discussing over phone?</div>
                  <a
                    href={`tel:${COMPANY_INFO.phones[0].number.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-orange-400 hover:underline text-xs"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>{COMPANY_INFO.phones[0].number}</span>
                  </a>
                </div>

              </div>
            </div>

          </div>
        ) : (
          /* QUOTATION GENERATED SUMMARY */
          <div className="max-w-2xl mx-auto bg-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <AnimatedCheck size={40} />
                <div>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                    <span>Quotation Successfully Prepared</span>
                  </span>
                  <h2 className="text-xl font-bold text-white mt-0.5">Official Estimate Receipt</h2>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono">Reference ID</span>
                <div className="font-mono text-sm font-bold text-orange-400">{quoteId}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs">
              <div>
                <span className="text-slate-500">Client:</span>
                <div className="font-semibold text-white mt-0.5">{clientName}</div>
              </div>
              <div>
                <span className="text-slate-500">Business:</span>
                <div className="font-semibold text-white mt-0.5">{businessName || 'Individual'}</div>
              </div>
              <div>
                <span className="text-slate-500">Contact:</span>
                <div className="font-semibold text-white mt-0.5">{phone}</div>
              </div>
              <div>
                <span className="text-slate-500">Delivery Pace:</span>
                <div className="font-semibold text-orange-400 mt-0.5 uppercase">{timeline}</div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-semibold text-slate-400">Included Scope:</h4>
              <div className="space-y-1.5">
                {selectedServices.map(id => {
                  const s = SERVICES.find(item => item.id === id);
                  return (
                    <div key={id} className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-orange-400 font-bold">#{s?.number}</span>
                        <span className="font-semibold text-white">{s?.title}</span>
                      </div>
                      <span className="text-slate-400 text-[10px]">Included</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-orange-500/40 flex items-center justify-between">
              <div>
                <div className="text-xs text-orange-300 font-semibold">Total Estimated Investment</div>
                <div className="text-[10px] text-slate-400">Valid for 30 calendar days</div>
              </div>
              <div className="text-2xl font-bold text-white">
                ${estimatedTotal}.00 USD
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setSubmitted(false)}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Adjust Estimate</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyToClipboard}
                  className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                </button>

                <button
                  onClick={sendToWhatsApp}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Send to WhatsApp</span>
                </button>
              </div>
            </div>

          </div>
        )}

      </section>

      {/* Subtle Toast Notification */}
      <Toast
        isOpen={showToast}
        onClose={() => setShowToast(false)}
        title="Quotation Generated Successfully!"
        message={`Reference #${quoteId || 'NEW'} prepared for ${clientName}. WhatsApp chat has been configured with our engineers.`}
        actionText="Send via WhatsApp"
        onAction={sendToWhatsApp}
      />

    </div>
  );
};
