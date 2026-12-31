import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { SERVICES, COMPANY_INFO, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { Toast } from '../components/Toast';
import { AnimatedCheck } from '../components/AnimatedCheck';
import { QuotationDocument } from '../components/QuotationDocument';
import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';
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
  RotateCcw,
  Download,
  Printer,
  Eye,
  Sliders,
  FileCheck
} from 'lucide-react';

interface QuotePageProps {
  initialServiceId?: string;
  onNavigate: (page: PageType) => void;
}

export const QuotePage: React.FC<QuotePageProps> = ({ 
  initialServiceId, 
  onNavigate 
}) => {
  // Navigation / View state: 'builder' | 'document'
  const [activeView, setActiveView] = useState<'builder' | 'document'>('builder');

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

  // Dates
  const [issueDate, setIssueDate] = useState<string>(() => {
    return new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  });

  const [validUntilDate, setValidUntilDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  });

  // State
  const [quoteId, setQuoteId] = useState<string>(() => {
    return `IS-QT-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  });
  const [copied, setCopied] = useState<boolean>(false);
  const [showToast, setShowToast] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);
  const [pdfSuccess, setPdfSuccess] = useState<boolean>(false);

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

  const handleGenerateDocument = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setActiveView('document');
    setShowToast(true);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  // Direct PDF Download using html-to-image & jsPDF
  const handleDownloadPdf = async () => {
    // If not in document view, switch to it first to render the DOM
    if (activeView !== 'document') {
      setActiveView('document');
      // Wait for React DOM update
      await new Promise(r => setTimeout(r, 250));
    }

    const element = document.getElementById('quotation-document-to-print');
    if (!element) return;

    setIsGeneratingPdf(true);
    setPdfSuccess(false);

    try {
      // html-to-image uses native SVG foreignObject rasterization, completely supporting modern CSS like oklch()
      // Explicit style overrides prevent browser centering margins (mx-auto) from displacing canvas content
      const imgData = await toPng(element, {
        quality: 0.98,
        pixelRatio: 2,
        backgroundColor: '#ffffff',
        cacheBust: false,
        skipFonts: true,
        fontEmbedCSS: '',
        style: {
          margin: '0',
          marginLeft: '0',
          marginRight: '0',
          marginTop: '0',
          marginBottom: '0',
          boxShadow: 'none',
          borderRadius: '0',
          border: 'none',
          width: '800px',
          maxWidth: '800px',
          minWidth: '800px',
          transform: 'none',
        }
      });

      const img = new Image();
      img.src = imgData;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed to load rendered quotation canvas'));
      });

      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth(); // 210 mm
      const pageHeight = pdf.internal.pageSize.getHeight(); // 297 mm

      // Balanced page margins (10mm left & right, 12mm top)
      const marginX = 10;
      const marginY = 12;
      const printableWidth = pageWidth - (marginX * 2); // 190 mm
      const maxSinglePageHeight = pageHeight - (marginY * 2); // 273 mm

      let renderWidth = printableWidth;
      let renderHeight = (img.height * renderWidth) / img.width;

      if (renderHeight <= maxSinglePageHeight) {
        // Fits comfortably on 1 A4 page with clean 10mm margins on both sides
        const x = marginX;
        const y = marginY;
        pdf.addImage(imgData, 'PNG', x, y, renderWidth, renderHeight);
      } else if (renderHeight <= maxSinglePageHeight * 1.15) {
        // Slightly taller than 1 page: scale down slightly to keep everything on 1 crisp page
        const scale = maxSinglePageHeight / renderHeight;
        renderWidth = renderWidth * scale;
        renderHeight = maxSinglePageHeight;
        const x = (pageWidth - renderWidth) / 2;
        const y = marginY;
        pdf.addImage(imgData, 'PNG', x, y, renderWidth, renderHeight);
      } else {
        // Multi-page slicing for comprehensive multi-service quotation
        let heightLeft = renderHeight;
        let position = marginY;

        pdf.addImage(imgData, 'PNG', marginX, position, renderWidth, renderHeight);
        heightLeft -= (pageHeight - marginY);

        while (heightLeft > 0) {
          position = position - pageHeight + (marginY * 2);
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', marginX, position, renderWidth, renderHeight);
          heightLeft -= (pageHeight - marginY);
        }
      }

      const fileName = `Innovative-Solutions-Quotation-${quoteId || 'ESTIMATE'}.pdf`;
      pdf.save(fileName);

      setPdfSuccess(true);
      setTimeout(() => setPdfSuccess(false), 3500);
    } catch (err) {
      console.error('Error generating PDF:', err);
      // Fallback: trigger print dialog if graphic capture encounters an issue
      window.print();
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  // Quotation Request & Proposal formulated from the CLIENT's perspective
  const generateClientQuotationRequest = () => {
    const fromLine = businessName
      ? `${clientName || 'Authorized Signatory'} from *${businessName}*`
      : clientName || 'Prospective Client';

    const phoneLine = phone ? `• Phone/WhatsApp: ${phone}` : '• Phone/WhatsApp: Available on this chat';
    const emailLine = email ? `\n• Email: ${email}` : '';

    const servicesBreakdown = selectedServices.map((id, idx) => {
      const s = SERVICES.find(item => item.id === id);
      const title = s?.title || id;
      let extra = '';

      if (id === 'web-development') {
        const tierName = websiteTier === 'basic' ? 'Basic Starter Landing Page ($199)' :
                         websiteTier === 'standard' ? 'Standard Business 5-8 Pages ($399)' :
                         websiteTier === 'advanced' ? 'Advanced Corporate Portal ($599)' :
                         'Custom Bespoke Web App ($850)';
        extra = `\n   - Scope: ${tierName}${needsEcommerce ? ' + Online Payment Gateway (EcoCash USD / Paynow)' : ''}`;
      } else if (id === 'pos-installation') {
        extra = `\n   - Scope: ${posCounters} Till Station${posCounters > 1 ? 's' : ''}${needsPosHardware ? ' + Barcode Scanner & Thermal Receipt Printer Hardware' : ' (Software License & Setup)'}`;
      } else if (id === 'graphics-design') {
        extra = needsBranding 
          ? '\n   - Scope: Complete Corporate Brand Identity (Vector Logo, Business Cards & Marketing Flyers)'
          : '\n   - Scope: Marketing Graphics & Social Media Promo Assets';
      } else if (id === 'software-development') {
        extra = '\n   - Scope: Bespoke Software Engineering & Database Architecture';
      } else if (id === 'small-marketing') {
        extra = '\n   - Scope: Small Business Local SEO & Google Maps Visibility';
      } else if (id === 'grand-marketing') {
        extra = '\n   - Scope: Enterprise Multi-Channel Brand & Digital Marketing';
      }

      return `${idx + 1}. *${title}*${extra}`;
    }).join('\n');

    const timelineText = timeline === 'urgent'
      ? 'Express Priority Sprint (2-4 Days)'
      : timeline === 'flexible'
      ? 'Phased Rollout (2-3 Weeks)'
      : 'Standard Turnaround (5-7 Days)';

    const userNotes = notes.trim()
      ? `\n\n*Our Project Notes & Specific Requirements:*\n"${notes.trim()}"`
      : '';

    return `*PROJECT QUOTATION REQUEST & PROPOSAL*
Reference: #${quoteId}
Date: ${issueDate}

*Client Information:*
• Contact Person: ${fromLine}
${phoneLine}${emailLine}

---------------------------------------------------
*Dear MrJuice & Innovative Solutions Team,*

We have reviewed our requirements and would like to formally request this quotation proposal for our business.

*We request the following services:*
${servicesBreakdown}

*Total Estimated Investment:* $${estimatedTotal}.00 USD
*Requested Project Timeline:* ${timelineText}${userNotes}

Please confirm your engineering availability, payment terms (EcoCash / Cash USD), and implementation start date. We look forward to working with you.

*Sent from:* ${businessName || clientName || 'Client Team'} via Innovative Solutions Quotation Desk`.trim();
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generateClientQuotationRequest());
    setCopied(true);
    setShowToast(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const sendToWhatsApp = () => {
    window.open(formatWhatsAppUrl(generateClientQuotationRequest()), '_blank');
  };

  return (
    <div className="w-full bg-black text-neutral-100 pb-20">
      
      {/* Print-specific style tag so only the quotation document prints */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #quotation-document-to-print, #quotation-document-to-print * {
            visibility: visible;
          }
          #quotation-document-to-print {
            position: absolute;
            left: 0;
            top: 0;
            width: 100% !important;
            margin: 0 !important;
            padding: 15mm !important;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>

      {/* Header Banner */}
      <PageHeaderBanner
        currentPage="quote"
        badge="Direct Commercial Estimates"
        title="Professional Project"
        highlightedWord="Quotation Desk"
        subtitle="Configure your engineering scope, calculate realistic investments, and instantly download a professional PDF quotation for your records or client procurement."
        onNavigate={onNavigate}
      />

      <section className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 pt-12">
        
        {/* Top Control Bar: Mode Switcher & Quick Actions */}
        <div className="bg-[#111111] border border-white/10 rounded-2xl p-3.5 mb-8 flex flex-wrap items-center justify-between gap-3">
          
          {/* Segmented View Mode Switcher */}
          <div className="flex items-center gap-1 p-1 bg-black rounded-full border border-white/10">
            <button
              onClick={() => setActiveView('builder')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeView === 'builder'
                  ? 'bg-[#222222] text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-[#FF932E]" />
              <span>1. Configure Scope</span>
            </button>
            <button
              onClick={() => setActiveView('document')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeView === 'document'
                  ? 'bg-brand-gradient text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>2. Formal Quotation & PDF</span>
            </button>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-gradient disabled:opacity-60 text-white text-xs font-semibold transition-all cursor-pointer"
              title="Download official PDF document"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isGeneratingPdf ? 'Rendering PDF...' : pdfSuccess ? 'PDF Downloaded!' : 'Download Official PDF'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] text-neutral-200 text-xs font-medium transition-colors border border-white/10 cursor-pointer"
              title="Print document"
            >
              <Printer className="w-3.5 h-3.5 text-neutral-400" />
              <span>Print</span>
            </button>

            <button
              onClick={sendToWhatsApp}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black text-xs font-semibold transition-colors border border-[#25D366]/35 cursor-pointer"
              title="Share quotation request proposal via WhatsApp to 0713 475 131"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Share on WhatsApp</span>
            </button>
          </div>

        </div>

        {/* VIEW 1: INTERACTIVE BUILDER */}
        {activeView === 'builder' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 8 Cols: Configurator Form */}
            <div className="lg:col-span-8 bg-[#111111] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-7">
              
              <div className="border-b border-white/10 pb-5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-xl font-display font-semibold text-white">Project Scope Configurator</h2>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-0.5">Select services, specific tiers, and add-ons to generate your formal quote.</p>
                </div>
                <div className="text-xs font-display text-[#FF932E] bg-black px-3 py-1 rounded-full border border-white/10">
                  Ref #{quoteId}
                </div>
              </div>

              {/* STEP 1: Core Services Selection */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-display font-semibold text-white uppercase tracking-[0.16em] flex items-center gap-2">
                    <span className="text-[#FF932E]">01.</span>
                    <span>Select Core Disciplines</span>
                  </div>
                  <span className="text-xs text-neutral-400">{selectedServices.length} Selected</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SERVICES.map((s) => {
                    const isSelected = selectedServices.includes(s.id);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => toggleService(s.id)}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#FF932E]/10 border-[#FF932E]/60 text-white'
                            : 'bg-black border-white/[0.08] text-neutral-300 hover:border-white/25'
                        }`}
                      >
                        <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected ? 'bg-[#FF932E] text-black' : 'border border-white/20 bg-[#181818]'
                        }`}>
                          {isSelected && <Check className="w-3 h-3" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-semibold text-neutral-100 flex items-center justify-between">
                            <span className="truncate">{s.title}</span>
                            <span className="text-[11px] font-display text-[#FF932E] shrink-0 ml-1">{s.number}</span>
                          </div>
                          <div className="text-[11px] text-neutral-400 line-clamp-1 mt-0.5">{s.shortDesc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 2: Scopes & Options */}
              <div className="space-y-4 pt-5 border-t border-white/10">
                <div className="text-xs font-display font-semibold text-white uppercase tracking-[0.16em] flex items-center gap-2">
                  <span className="text-[#FF932E]">02.</span>
                  <span>Technical Tiers & Hardware Options</span>
                </div>

                {/* Web Tier Selector */}
                {selectedServices.includes('web-development') && (
                  <div className="space-y-2.5 p-4 rounded-xl bg-black border border-white/[0.08]">
                    <label className="text-xs font-semibold text-[#FF932E]">Website Package Level:</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        { id: 'basic', label: 'Starter', price: '$199', desc: '1-3 Pages' },
                        { id: 'standard', label: 'Standard', price: '$399', desc: '5-8 Pages + CMS' },
                        { id: 'advanced', label: 'Corporate', price: '$599', desc: 'Portal & Dynamic' },
                        { id: 'custom', label: 'Bespoke', price: '$850', desc: 'Enterprise App' }
                      ].map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setWebsiteTier(tier.id)}
                          className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            websiteTier === tier.id
                              ? 'bg-[#FF932E]/15 border-[#FF932E] text-white'
                              : 'bg-[#111111] border-white/[0.08] text-neutral-400 hover:border-white/25'
                          }`}
                        >
                          <div className="text-xs font-semibold text-neutral-100">{tier.label}</div>
                          <div className="text-xs font-display font-semibold text-[#FF932E] mt-0.5">{tier.price}</div>
                          <div className="text-[11px] text-neutral-500 mt-0.5">{tier.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* POS Details */}
                {selectedServices.includes('pos-installation') && (
                  <div className="p-4 rounded-xl bg-black border border-white/[0.08] space-y-3">
                    <div className="text-xs font-semibold text-[#FF932E]">Point of Sale (POS) Stations</div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="text-neutral-300">Active Checkout Stations / Tills:</span>
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setPosCounters(num)}
                            className={`w-8 h-8 rounded-full text-xs font-display font-semibold transition-colors cursor-pointer ${
                              posCounters === num
                                ? 'bg-brand-gradient text-white'
                                : 'bg-[#181818] border border-white/10 text-neutral-400 hover:text-white'
                            }`}
                          >
                            {num}
                          </button>
                        ))}
                      </div>
                    </div>

                    <label className="flex items-center gap-2.5 text-xs text-neutral-300 cursor-pointer pt-2 border-t border-white/[0.08]">
                      <input
                        type="checkbox"
                        checked={needsPosHardware}
                        onChange={(e) => setNeedsPosHardware(e.target.checked)}
                        className="w-4 h-4 rounded accent-[#FF932E]"
                      />
                      <span>Include thermal receipt printer and barcode scanner hardware sourcing ($180/till)</span>
                    </label>
                  </div>
                )}

                {/* Add-ons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 p-3.5 rounded-xl bg-black border border-white/[0.08] cursor-pointer hover:border-white/25 transition-colors">
                    <input
                      type="checkbox"
                      checked={needsEcommerce}
                      onChange={(e) => setNeedsEcommerce(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#FF932E]"
                    />
                    <div>
                      <div className="text-xs font-semibold text-neutral-100">Local Payment Gateway ($150)</div>
                      <div className="text-[11px] text-neutral-400">EcoCash USD, Paynow & Visa/Mastercard webhook</div>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3.5 rounded-xl bg-black border border-white/[0.08] cursor-pointer hover:border-white/25 transition-colors">
                    <input
                      type="checkbox"
                      checked={needsBranding}
                      onChange={(e) => setNeedsBranding(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#FF932E]"
                    />
                    <div>
                      <div className="text-xs font-semibold text-neutral-100">Branding & Flyer Suite ($140)</div>
                      <div className="text-[11px] text-neutral-400">Vector Logo, business cards & marketing flyers</div>
                    </div>
                  </label>
                </div>

                {/* Delivery Timeline */}
                <div className="space-y-2">
                  <label className="text-xs font-medium text-neutral-300">Deployment Pace / Timeline:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'standard', label: 'Standard Delivery', note: '5-7 Days (Regular)' },
                      { id: 'urgent', label: 'Express Sprint', note: '2-4 Days (+20%)' },
                      { id: 'flexible', label: 'Phased Rollout', note: '2-3 Weeks' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTimeline(t.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          timeline === t.id
                            ? 'bg-[#FF932E]/15 border-[#FF932E] text-white'
                            : 'bg-black border-white/[0.08] text-neutral-400 hover:border-white/25'
                        }`}
                      >
                        <div className="text-xs font-semibold text-neutral-100">{t.label}</div>
                        <div className="text-[11px] text-neutral-400 mt-0.5">{t.note}</div>
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* STEP 3: Client Details */}
              <div className="space-y-3.5 pt-5 border-t border-white/10">
                <div className="text-xs font-display font-semibold text-white uppercase tracking-[0.16em] flex items-center gap-2">
                  <span className="text-[#FF932E]">03.</span>
                  <span>Client & Company Details (For Quotation Letterhead)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1.5">
                    <label className="font-medium text-neutral-300">Client / Representative Name *</label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. John Moyo / Tendai Chisango"
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-neutral-300">Business or Institution Name</label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Manica Hardware Supplies"
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-neutral-300">Phone / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 0713 475 131"
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-medium text-neutral-300">Email Address (Optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. info@business.co.zw"
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-300">Project Specifications / Special Requests</label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specific inventory categories, branches in Mutare/Harare, or specific requirements..."
                    className="w-full bg-black border border-white/15 rounded-xl p-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-neutral-400">
                  Ready to produce the official letterhead quotation document?
                </div>
                
                <button
                  type="button"
                  onClick={() => handleGenerateDocument()}
                  className="px-6 py-3 rounded-full bg-brand-gradient text-white font-semibold text-xs sm:text-sm transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Preview & Generate Official Document</span>
                </button>
              </div>

            </div>

            {/* Right 4 Cols: Live Dynamic Cost Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 space-y-5">
                
                <div className="border-b border-white/10 pb-3.5 flex items-center justify-between">
                  <div className="text-xs font-display font-medium uppercase tracking-[0.18em] text-[#FF932E]">
                    Live Quotation
                  </div>
                  <span className="text-xs text-neutral-400">USD ($)</span>
                </div>

                <div className="bg-black p-5 rounded-xl border border-white/[0.08] text-center space-y-1">
                  <div className="text-xs text-neutral-400 font-medium">Calculated Project Investment</div>
                  <div className="text-4xl font-display font-semibold text-white">
                    ${estimatedTotal}
                    <span className="text-sm text-neutral-500 font-normal">.00</span>
                  </div>
                  <div className="text-xs text-[#FF932E] font-medium pt-1">
                    Transparent pricing • Full handover
                  </div>
                </div>

                {/* Included Services summary */}
                <div className="space-y-2 text-xs">
                  <div className="font-semibold text-neutral-200">Selected Disciplines ({selectedServices.length}):</div>
                  <ul className="space-y-1.5 text-neutral-400">
                    {selectedServices.map(id => {
                      const s = SERVICES.find(item => item.id === id);
                      return (
                        <li key={id} className="flex items-center justify-between text-xs py-0.5">
                          <span className="text-neutral-300 truncate max-w-[200px]">{s?.title || id}</span>
                          <span className="text-[#FF932E] font-medium shrink-0">Included</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Direct CTA */}
                <div className="space-y-2.5 pt-3 border-t border-white/10">
                  <button
                    onClick={() => handleGenerateDocument()}
                    className="w-full py-3 rounded-full bg-brand-gradient text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>View Formal Quotation Sheet</span>
                  </button>

                  <button
                    onClick={sendToWhatsApp}
                    className="w-full py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                    title="Share proposal request via WhatsApp to Lead Developer MrJuice"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Share Request on WhatsApp</span>
                  </button>

                  <button
                    onClick={handleDownloadPdf}
                    disabled={isGeneratingPdf}
                    className="w-full py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] disabled:opacity-60 text-neutral-100 font-medium text-xs transition-all flex items-center justify-center gap-1.5 border border-white/10 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#FF932E]" />
                    <span>{isGeneratingPdf ? 'Generating PDF...' : 'Download Official PDF'}</span>
                  </button>
                </div>

                {/* Local Mutare Assurance */}
                <div className="p-4 rounded-xl bg-black border border-white/[0.08] text-xs text-neutral-400 space-y-1.5">
                  <div className="font-semibold text-neutral-200 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#FF932E]" />
                    <span>Zimbabwe Business Guarantee</span>
                  </div>
                  <p className="leading-relaxed">
                    Physical shop walk-in support at Badhella Arcade Mall, Mutare. 3-Month Comprehensive Warranty on all deployments.
                  </p>
                </div>

                <div className="text-center text-xs text-neutral-400 pt-1">
                  <span>Direct WhatsApp & Hotline: </span>
                  <a
                    href={`tel:${COMPANY_INFO.phones[0].number.replace(/\s+/g, '')}`}
                    className="font-semibold text-[#FF932E] hover:underline"
                  >
                    0713 475 131
                  </a>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* VIEW 2: FORMAL QUOTATION DOCUMENT (PDF READY) */}
        {activeView === 'document' && (
          <div className="space-y-6">
            
            {/* Top Toolbar */}
            <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <AnimatedCheck size={36} />
                <div>
                  <h3 className="text-base font-display font-semibold text-white">
                    Official Quotation Document Ready
                  </h3>
                  <p className="text-xs text-neutral-400">
                    Reference #{quoteId} • Formatted for A4 export and commercial dispatch
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setActiveView('builder')}
                  className="px-4 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] text-neutral-200 text-xs font-medium flex items-center gap-1.5 transition-colors border border-white/10 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Adjust Scope</span>
                </button>

                <button
                  onClick={copyToClipboard}
                  className="px-4 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] text-neutral-200 text-xs font-medium flex items-center gap-1.5 transition-colors border border-white/10 cursor-pointer"
                  title="Copy client proposal request text to clipboard"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#25D366]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Proposal' : 'Copy Request'}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-full bg-white/[0.07] hover:bg-white/[0.14] text-neutral-200 text-xs font-medium flex items-center gap-1.5 transition-colors border border-white/10 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Print</span>
                </button>

                <button
                  onClick={sendToWhatsApp}
                  className="px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Share quotation request proposal directly with Lead Developer MrJuice"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Share on WhatsApp</span>
                </button>

                <button
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="px-5 py-2 rounded-full bg-brand-gradient disabled:opacity-60 text-white text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isGeneratingPdf ? 'Generating PDF...' : pdfSuccess ? 'PDF Downloaded!' : 'Download Official PDF'}</span>
                </button>
              </div>
            </div>

            {/* The Formal Document Canvas */}
            <div className="overflow-x-auto pb-4">
              <QuotationDocument
                quoteId={quoteId}
                date={issueDate}
                validUntil={validUntilDate}
                clientName={clientName}
                businessName={businessName}
                phone={phone}
                email={email}
                notes={notes}
                selectedServices={selectedServices}
                websiteTier={websiteTier}
                needsEcommerce={needsEcommerce}
                needsPosHardware={needsPosHardware}
                posCounters={posCounters}
                needsBranding={needsBranding}
                timeline={timeline}
                total={estimatedTotal}
              />
            </div>

            {/* Bottom export bar */}
            <div className="p-5 rounded-2xl bg-[#111111] border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-neutral-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF932E] shrink-0" />
                <span>
                  Valid for 14 calendar days from issuance. Direct walk-in consultation at Shop 3, Badhella Arcade Mall, Mutare.
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={sendToWhatsApp}
                  className="px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-semibold text-xs transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Share on WhatsApp</span>
                </button>
                <button
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="px-4 py-2 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white font-semibold text-xs transition-all inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#FF932E]" />
                  <span>Download PDF Document</span>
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
        title="Quotation Request Ready"
        message={`Client proposal request for Ref #${quoteId} is prepared. Forward directly to Lead Developer MrJuice on WhatsApp (0713 475 131) or download the PDF.`}
        actionText="Send via WhatsApp"
        onAction={sendToWhatsApp}
      />

    </div>
  );
};
