import React from 'react';
import { SERVICES, COMPANY_INFO } from '../data/companyData';
import { CheckCircle2, ShieldCheck, Phone, Mail, MapPin, Globe } from 'lucide-react';

export interface QuotationDocumentProps {
  quoteId: string;
  date: string;
  validUntil: string;
  clientName: string;
  businessName: string;
  phone: string;
  email: string;
  notes?: string;
  selectedServices: string[];
  websiteTier: string;
  needsEcommerce: boolean;
  needsPosHardware: boolean;
  posCounters: number;
  needsBranding: boolean;
  timeline: string;
  total: number;
}

export const QuotationDocument: React.FC<QuotationDocumentProps> = ({
  quoteId,
  date,
  validUntil,
  clientName,
  businessName,
  phone,
  email,
  notes,
  selectedServices,
  websiteTier,
  needsEcommerce,
  needsPosHardware,
  posCounters,
  needsBranding,
  timeline,
  total
}) => {
  // Build detailed itemized line items
  const lineItems: Array<{
    id: string;
    num: number;
    title: string;
    description: string;
    scope: string[];
    tierOrQty: string;
    unitPrice: number;
    totalPrice: number;
  }> = [];

  let itemCounter = 1;

  if (selectedServices.includes('web-development')) {
    let price = 399;
    let tierLabel = 'Standard Business';
    let scopeItems = [
      'Custom Responsive Architecture (Mobile, Tablet, Desktop)',
      'Fast Zimbabwean Network Optimization (Econet / NetOne low data)',
      'Contact Forms, WhatsApp CTA & Google Maps Integration',
      'Free 1-Year .co.zw Domain & SSD Cloud Hosting Setup'
    ];

    if (websiteTier === 'basic') {
      price = 199;
      tierLabel = 'Starter / One-Page';
      scopeItems = [
        'Single-page landing website or mini portfolio',
        'Direct WhatsApp contact button & service showcase',
        'Fast mobile responsive layout'
      ];
    } else if (websiteTier === 'standard') {
      price = 399;
      tierLabel = 'Standard Business (5-8 Pages)';
      scopeItems = [
        '5-8 Custom pages (Home, About, Services, Gallery, Contact)',
        'Content Management System (CMS) for easy self-editing',
        'SEO Foundations & Local Google Search indexing',
        'Social Media & WhatsApp direct chat routing'
      ];
    } else if (websiteTier === 'advanced') {
      price = 599;
      tierLabel = 'Advanced Corporate / Dynamic';
      scopeItems = [
        'Multi-page corporate portal with custom product/service catalog',
        'Advanced database integration, search & filtering',
        'Dynamic lead intake workflows & staff email accounts',
        'Speed & performance audit guaranteed < 1.5s'
      ];
    } else if (websiteTier === 'custom') {
      price = 850;
      tierLabel = 'Bespoke Web Application';
      scopeItems = [
        'Full bespoke web application with custom authentication',
        'Custom admin dashboards, role-based controls & analytics',
        'Integrated API webhooks & secure cloud database'
      ];
    }

    lineItems.push({
      id: 'web-dev',
      num: itemCounter++,
      title: 'Web Engineering & Development',
      description: `Professional Web Solution (${tierLabel})`,
      scope: scopeItems,
      tierOrQty: tierLabel,
      unitPrice: price,
      totalPrice: price
    });
  }

  if (selectedServices.includes('pos-installation')) {
    const basePosPrice = 249 + (posCounters - 1) * 90;
    const posScope = [
      'Multi-Currency Engine: Seamless USD and ZWG dual-currency support',
      'Offline Resilience: Continues sales even when WiFi or power cuts occur',
      'Live Inventory Tracking, Low-Stock Warnings & Daily Sales Reports',
      `Full software licensing & cashier till configuration (${posCounters} Counter${posCounters > 1 ? 's' : ''})`,
      'On-site Cashier & Manager Hands-on Training in Mutare'
    ];

    lineItems.push({
      id: 'pos',
      num: itemCounter++,
      title: 'Retail POS Software & Management System',
      description: `Automated Point-of-Sale System for ${posCounters} checkout station${posCounters > 1 ? 's' : ''}`,
      scope: posScope,
      tierOrQty: `${posCounters} Counter${posCounters > 1 ? 's' : ''}`,
      unitPrice: basePosPrice,
      totalPrice: basePosPrice
    });

    if (needsPosHardware) {
      const hardwarePrice = 180 * posCounters;
      lineItems.push({
        id: 'pos-hardware',
        num: itemCounter++,
        title: 'POS Hardware Peripheral Package',
        description: `Thermal Receipt Printer (58mm/80mm) + High-Speed USB Barcode Scanner (x${posCounters})`,
        scope: [
          'High-speed thermal receipt printer (no ink required)',
          'Plug-and-play USB laser barcode scanner',
          'Heavy-duty cables and local setup testing'
        ],
        tierOrQty: `${posCounters} Unit${posCounters > 1 ? 's' : ''}`,
        unitPrice: 180,
        totalPrice: hardwarePrice
      });
    }
  }

  if (selectedServices.includes('digital-marketing')) {
    lineItems.push({
      id: 'digital-marketing',
      num: itemCounter++,
      title: 'Performance Digital Marketing & Google Ads',
      description: 'High-ROI Search, YouTube & Meta ad campaigns with lead tracking',
      scope: [
        'Targeted Google Search & Meta ad campaign structure setup',
        'High-converting landing page optimization & sales copywriting',
        'Direct WhatsApp lead generation automated routing',
        'Audience retargeting pixels & conversion tracking setup',
        'Weekly Return-On-Ad-Spend (ROAS) & Cost-Per-Lead reporting'
      ],
      tierOrQty: 'Setup & Campaign',
      unitPrice: 250,
      totalPrice: 250
    });
  }

  if (selectedServices.includes('social-media-management')) {
    lineItems.push({
      id: 'social-media-mgmt',
      num: itemCounter++,
      title: 'Social Media Management & Content Production',
      description: 'Monthly multi-channel publishing, reels & community engagement',
      scope: [
        'Monthly editorial strategy & visual content calendar (12-16 posts)',
        '4 High-engagement short-form video reels (Instagram/TikTok)',
        'Facebook, Instagram, LinkedIn & TikTok daily distribution',
        'Direct message (DM) & comment customer inquiry response support',
        'End-of-month audience growth, reach & engagement analytics'
      ],
      tierOrQty: 'Monthly Management',
      unitPrice: 190,
      totalPrice: 190
    });
  }

  if (selectedServices.includes('graphics-design') || needsBranding) {
    lineItems.push({
      id: 'branding',
      num: itemCounter++,
      title: 'Corporate Brand Identity & Marketing Collateral',
      description: 'High-resolution logo design, business cards, and promotional flyer set',
      scope: [
        'Vector Logo Design with full color variations & brand guidelines',
        'Print-ready Business Card & Letterhead artwork (PDF/AI)',
        'Promotional Social Media & Print Marketing Flyers',
        'Full intellectual property ownership & master source files'
      ],
      tierOrQty: 'Full Identity Set',
      unitPrice: 140,
      totalPrice: 140
    });
  }

  if (needsEcommerce && websiteTier !== 'advanced' && websiteTier !== 'custom') {
    lineItems.push({
      id: 'ecommerce-addon',
      num: itemCounter++,
      title: 'Zimbabwe Payment Gateway Integration',
      description: 'Secure checkout with EcoCash USD, Paynow, and Visa/Mastercard',
      scope: [
        'Instant EcoCash USD & ZimSwitch Paynow automated webhook checkout',
        'Direct order confirmation email and WhatsApp alert notifications',
        'SSL-secured checkout tunnel with fraud screening'
      ],
      tierOrQty: 'Gateway Module',
      unitPrice: 150,
      totalPrice: 150
    });
  }

  if (selectedServices.includes('software-development')) {
    lineItems.push({
      id: 'custom-software',
      num: itemCounter++,
      title: 'Bespoke Software Engineering & Systems',
      description: 'Custom portal, ERP, school system or inventory engine',
      scope: [
        'Tailored database architecture & multi-user role permissions',
        'Automated record-keeping, PDF report generation & export to Excel',
        'Full source code documentation & 60-day engineering warranty'
      ],
      tierOrQty: 'Milestone 1',
      unitPrice: 600,
      totalPrice: 600
    });
  }

  if (selectedServices.includes('small-marketing')) {
    lineItems.push({
      id: 'small-mktg',
      num: itemCounter++,
      title: 'Growth Marketing Package (Small Business)',
      description: 'Localized promotional reach & Google Maps optimization',
      scope: [
        'Google Business Profile verification & local SEO ranking boost',
        'WhatsApp Business Catalog configuration & promotional graphics'
      ],
      tierOrQty: 'Launch Bundle',
      unitPrice: 180,
      totalPrice: 180
    });
  }

  if (selectedServices.includes('grand-marketing')) {
    lineItems.push({
      id: 'grand-mktg',
      num: itemCounter++,
      title: 'Grand Enterprise Marketing Campaign',
      description: 'Comprehensive omni-channel acquisition and digital dominance',
      scope: [
        'Multi-channel advertising (Search, Display, Meta, TikTok)',
        'Full video commercial shoot & high-end marketing creatives'
      ],
      tierOrQty: 'Enterprise Sprint',
      unitPrice: 450,
      totalPrice: 450
    });
  }

  if (selectedServices.includes('analytics')) {
    lineItems.push({
      id: 'analytics-svc',
      num: itemCounter++,
      title: 'Business Analytics & Conversion Tracking',
      description: 'Executive Looker Studio dashboards & real-time revenue telemetry',
      scope: [
        'Google Tag Manager & Google Analytics 4 deep event tracking',
        'Executive revenue & conversion dashboard'
      ],
      tierOrQty: 'Configuration',
      unitPrice: 120,
      totalPrice: 120
    });
  }

  if (selectedServices.includes('business-management')) {
    lineItems.push({
      id: 'biz-mgmt',
      num: itemCounter++,
      title: 'Business Process Automation & ERP Setup',
      description: 'Digitize internal approvals, invoicing, and inventory control',
      scope: [
        'Process mapping & automated digital documentation workflows',
        'Staff training and operational standard operating procedure (SOP) manuals'
      ],
      tierOrQty: 'Implementation',
      unitPrice: 220,
      totalPrice: 220
    });
  }

  // Calculate subtotal
  const subtotal = lineItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const isUrgent = timeline === 'urgent';
  const urgencyFee = isUrgent ? Math.round(subtotal * 0.2) : 0;
  const calculatedGrandTotal = subtotal + urgencyFee;

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div 
        id="quotation-document-to-print"
        className="bg-white text-slate-900 font-sans p-6 sm:p-10 rounded-xl shadow-2xl w-full border border-slate-200 select-text"
        style={{ minHeight: '1050px', margin: '0' }}
      >
      {/* ========================================================
          DOCUMENT HEADER / LETTERHEAD
         ======================================================== */}
      <div className="border-b-2 border-slate-900 pb-6 mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          
          {/* Company Branding */}
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-[#ea580c] flex items-center justify-center text-white font-extrabold text-lg">
                IS
              </div>
              <h1 className="text-2xl font-black tracking-tight text-slate-950 uppercase">
                {COMPANY_INFO.name}
              </h1>
            </div>
            <p className="text-xs font-semibold text-[#ea580c] tracking-wide uppercase">
              Web & Software Engineering • Retail Automation
            </p>
            <div className="text-[11px] text-slate-600 space-y-0.5 pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>Shop 3, Badhella Arcade Mall, Mutare, Zimbabwe</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>Hotlines: 0713 475 131 / 0771 445 642</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>mrjuice017@gmail.com • Online Nationwide & Worldwide</span>
              </div>
            </div>
          </div>

          {/* Quotation Metadata Box */}
          <div className="sm:text-right bg-slate-50 border border-slate-200 rounded-lg p-3 sm:min-w-[220px]">
            <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
              Commercial Quotation
            </div>
            <div className="font-mono text-lg font-black text-slate-900 mt-0.5">
              #{quoteId}
            </div>
            <div className="text-[11px] text-slate-600 mt-2 space-y-0.5">
              <div>
                <span className="font-medium text-slate-500">Issue Date:</span>{' '}
                <span className="font-semibold text-slate-800">{date}</span>
              </div>
              <div>
                <span className="font-medium text-slate-500">Valid Until:</span>{' '}
                <span className="font-semibold text-emerald-700">{validUntil}</span>
              </div>
              <div>
                <span className="font-medium text-slate-500">Currency:</span>{' '}
                <span className="font-bold text-slate-900">USD ($)</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================
          BILL TO / CLIENT SECTION
         ======================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Client / Organization (Bill To)
          </div>
          <div className="text-sm font-bold text-slate-900">
            {clientName || 'Valued Client'}
          </div>
          <div className="text-xs font-medium text-slate-700 mt-0.5">
            {businessName ? `Company: ${businessName}` : 'Individual / Sole Proprietor'}
          </div>
          <div className="text-xs text-slate-600 mt-1">
            <span>Contact Phone: </span>
            <span className="font-mono font-semibold text-slate-800">{phone || 'Pending'}</span>
          </div>
          {email && (
            <div className="text-xs text-slate-600">
              <span>Email: </span>
              <span className="text-slate-800">{email}</span>
            </div>
          )}
        </div>

        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Project Deployment Specifications
          </div>
          <div className="space-y-1 text-slate-700 text-xs">
            <div>
              <span className="text-slate-500">Delivery Timeline:</span>{' '}
              <span className="font-semibold capitalize text-slate-900">
                {timeline === 'urgent' ? 'Express Delivery (Priority Sprint 3-4 Days)' : 'Standard Delivery (5-7 Business Days)'}
              </span>
            </div>
            <div>
              <span className="text-slate-500">Service Location:</span>{' '}
              <span className="font-semibold text-slate-900">
                On-site in Mutare / Remote Deployment Nationwide
              </span>
            </div>
            <div>
              <span className="text-slate-500">Technical Lead:</span>{' '}
              <span className="font-semibold text-slate-900">
                Innovative Solutions Engineering Dept.
              </span>
            </div>
            {notes && (
              <div className="pt-1 text-[11px] text-slate-600 italic">
                <span>Special Notes: "{notes}"</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ========================================================
          ITEMIZED SERVICES TABLE
         ======================================================== */}
      <div className="mb-6">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white font-semibold border-b border-slate-900">
              <th className="py-2.5 px-3 text-center w-10">#</th>
              <th className="py-2.5 px-3">Service & Technical Scope</th>
              <th className="py-2.5 px-3 w-28 text-center">Tier / Qty</th>
              <th className="py-2.5 px-3 text-right w-24">Unit (USD)</th>
              <th className="py-2.5 px-3 text-right w-24">Total (USD)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {lineItems.length > 0 ? (
              lineItems.map((item, idx) => (
                <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="py-3 px-3 font-mono font-bold text-slate-500 text-center align-top">
                    {String(item.num).padStart(2, '0')}
                  </td>
                  <td className="py-3 px-3 align-top">
                    <div className="font-bold text-slate-900 text-xs sm:text-sm">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      {item.description}
                    </div>
                    <ul className="mt-1.5 space-y-0.5 pl-3 list-disc text-[10px] text-slate-600">
                      {item.scope.map((s, sIdx) => (
                        <li key={sIdx}>{s}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="py-3 px-3 text-center font-medium text-slate-700 align-top">
                    {item.tierOrQty}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-semibold text-slate-800 align-top">
                    ${item.unitPrice}.00
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-950 align-top">
                    ${item.totalPrice}.00
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-400">
                  No services selected. Please select at least one discipline above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ========================================================
          FINANCIAL TOTALS SECTION
         ======================================================== */}
      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6 pt-2 border-t-2 border-slate-900">
        
        {/* Payment Methods and Local Zimbabwe Compliance */}
        <div className="text-xs text-slate-600 space-y-2 max-w-sm">
          <div className="font-bold text-slate-900 uppercase text-[11px] tracking-wide">
            Payment Terms & Bank Details:
          </div>
          <ul className="space-y-1 text-[11px] text-slate-600">
            <li className="flex items-start gap-1.5">
              <span className="text-[#ea580c] font-bold">•</span>
              <span><strong>Cash (USD):</strong> Accepted at Shop 3, Badhella Arcade Mall, Mutare.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#ea580c] font-bold">•</span>
              <span><strong>EcoCash USD:</strong> Send to Official Merchant: <strong>0788 891 194</strong></span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#ea580c] font-bold">•</span>
              <span><strong>Bank Transfer / Nostro:</strong> Invoice details provided on contract signing.</span>
            </li>
            <li className="flex items-start gap-1.5">
              <span className="text-[#ea580c] font-bold">•</span>
              <span><strong>Milestone Terms:</strong> 50% commitment deposit, 50% upon final delivery & staff training.</span>
            </li>
          </ul>
        </div>

        {/* Calculation Summary Box */}
        <div className="w-full sm:w-72 bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-2 text-xs">
          <div className="flex justify-between items-center text-slate-600">
            <span>Subtotal:</span>
            <span className="font-mono font-semibold text-slate-900">${subtotal}.00 USD</span>
          </div>

          {isUrgent && (
            <div className="flex justify-between items-center text-orange-700">
              <span>Express Sprint (+20%):</span>
              <span className="font-mono font-semibold">+${urgencyFee}.00 USD</span>
            </div>
          )}

          <div className="pt-2 border-t border-slate-300 flex justify-between items-baseline">
            <span className="text-xs font-extrabold uppercase tracking-wide text-slate-900">
              Total Amount:
            </span>
            <span className="font-mono text-xl font-black text-[#ea580c]">
              ${calculatedGrandTotal}.00 USD
            </span>
          </div>

          <div className="text-[10px] text-emerald-700 text-right font-medium">
            ✓ Guaranteed 30-Day Technical Warranty
          </div>
        </div>

      </div>

      {/* ========================================================
          TERMS & SIGNATURE AUTHORIZATION
         ======================================================== */}
      <div className="border-t border-slate-200 pt-5 text-[10px] text-slate-500 space-y-4">
        <div>
          <span className="font-bold text-slate-700 uppercase">Commercial Terms & Warranty:</span>{' '}
          All software systems, web engineering code, and hardware deployments carry a 30-day post-delivery bug-fix warranty. Full administrative passwords and source code credentials are transferred to the client upon final settlement. In-person installation and staff training are included within Mutare.
        </div>

        <div className="grid grid-cols-2 gap-8 pt-4 items-end">
          {/* MrJuice Lead Developer Signature Block */}
          <div className="flex flex-col items-start justify-end">
            <div className="relative mb-1 min-h-[64px] flex items-center w-full">
              {/* Background Digital Stamp / Verification Seal */}
              <div className="absolute -left-1 top-0 opacity-15 pointer-events-none select-none">
                <svg width="76" height="76" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="46" stroke="#1e3a8a" strokeWidth="2" strokeDasharray="4 2" />
                  <circle cx="50" cy="50" r="39" stroke="#1e3a8a" strokeWidth="1" />
                  <path id="stamp-curve" d="M 18 50 A 32 32 0 0 1 82 50" fill="transparent" />
                  <text className="text-[7.5px] font-bold fill-[#1e3a8a] uppercase tracking-widest">
                    <textPath href="#stamp-curve" startOffset="50%" textAnchor="middle">INNOVATIVE SOLUTIONS</textPath>
                  </text>
                  <circle cx="50" cy="50" r="16" fill="#1e3a8a" fillOpacity="0.08" />
                </svg>
              </div>

              {/* Handcrafted Bastlga One Signature */}
              <div className="relative z-10 pl-2">
                <div 
                  className="font-bastliga text-4xl text-blue-950 select-none tracking-wide"
                  style={{ 
                    fontFamily: "'Bastliga One', 'Bastlga one', 'Alex Brush', 'Great Vibes', 'Dancing Script', 'Caveat', cursive",
                    fontStyle: 'italic',
                    lineHeight: '1.05',
                    transform: 'rotate(-2.5deg)',
                    transformOrigin: 'left bottom',
                    letterSpacing: '0.04em'
                  }}
                >
                  MrJuice
                </div>
                {/* Pen flourish line stroke under signature */}
                <svg 
                  className="w-36 h-4 text-blue-900 mt-[-4px] ml-0.5 overflow-visible" 
                  viewBox="0 0 140 16" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    d="M2 10 C 35 14, 75 3, 135 6 C 98 12, 42 16, 12 13 C 58 12, 112 8, 138 10" 
                    stroke="#1e3a8a" 
                    strokeWidth="1.8" 
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="137" cy="10" r="1.5" fill="#1e3a8a" />
                </svg>
              </div>
            </div>

            <div className="w-full border-t border-slate-400 pt-2 text-left">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-extrabold text-slate-900 text-xs tracking-tight">MrJuice</span>
                <span className="text-[9px] uppercase tracking-wider bg-blue-100 text-blue-800 font-bold px-1.5 py-0.5 rounded">
                  Lead Developer & Systems Architect
                </span>
              </div>
              <div className="text-[10px] text-slate-600 font-medium mt-0.5">
                Innovative Solutions • Mutare Engineering Desk
              </div>
              <div className="font-mono text-[9px] text-slate-400 mt-1 flex items-center gap-1">
                <span className="text-emerald-700 font-bold">✓ Verified Digital Seal</span>
                <span>• Ref #{quoteId || 'ESTIMATE'} • {date}</span>
              </div>
            </div>
          </div>

          {/* Client Acceptance Block */}
          <div className="flex flex-col items-start justify-end">
            <div className="min-h-[64px] flex flex-col justify-end pb-2 w-full">
              <div className="text-[10px] text-slate-400 italic">
                {businessName || clientName ? 'Accepted & Authorized by Client:' : 'Client Acceptance & Authorized Signature:'}
              </div>
              <div className="font-mono text-xs font-semibold text-slate-700 truncate">
                {businessName ? `${businessName} (${clientName || 'Signatory'})` : clientName ? clientName : '____________________________________'}
              </div>
            </div>

            <div className="w-full border-t border-slate-400 pt-2 text-left">
              <div className="font-bold text-slate-800 text-xs">Client Acceptance & Authorization</div>
              <div className="text-[10px] text-slate-500">Commercial Sign-Off & Project Kickoff Authorization</div>
              <div className="font-mono text-[9px] text-slate-400 mt-1">
                Sign & Return / Confirm via WhatsApp (0713 475 131)
              </div>
            </div>
          </div>
        </div>
      </div>

      </div>
    </div>
  );
};
