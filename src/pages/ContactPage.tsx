import React, { useState } from 'react';
import { PageType } from '../types';
import { COMPANY_INFO, SERVICES, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { Toast } from '../components/Toast';
import { AnimatedCheck } from '../components/AnimatedCheck';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  MessageCircle, 
  CheckCircle2, 
  Navigation,
  ExternalLink
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Web Development');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [toastInfo, setToastInfo] = useState<{ open: boolean; title: string; message: string }>({
    open: false,
    title: '',
    message: ''
  });

  // Email section state
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [emailSender, setEmailSender] = useState('');

  const primaryPhoneClean = COMPANY_INFO.phones[0].number.replace(/[^0-9]/g, '');

  // All forms EXCEPT the email section route directly to WhatsApp
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    const formattedMessage = `Hello Innovative Solutions!\n\n*Name:* ${name}\n*Phone / WhatsApp:* ${phone}\n*Email:* ${email || 'Not specified'}\n*Service:* ${subject}\n*Inquiry Details:* ${message}`;
    
    window.open(formatWhatsAppUrl(formattedMessage), '_blank');
    setIsSent(true);
    setToastInfo({
      open: true,
      title: 'Inquiry Dispatched Successfully!',
      message: `WhatsApp chat opened for ${name} regarding ${subject}.`
    });
  };

  const handleEmailSectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(emailSubject || 'Inquiry from Website')}&body=${encodeURIComponent(`From: ${emailSender}\n\n${emailBody}`)}`;
    window.location.href = mailtoUrl;
    setToastInfo({
      open: true,
      title: 'Email Client Opened!',
      message: `Drafting message to ${COMPANY_INFO.email}`
    });
  };

  return (
    <div className="w-full space-y-12 pb-16">
      
      {/* Background Video Header Banner */}
      <PageHeaderBanner
        currentPage="contact"
        badge="Mutare Headquarters"
        title="Contact Innovative"
        highlightedWord="Solutions"
        subtitle="Visit our office at Badhella Arcade Mall, Mutare or chat instantly with our technical engineers via WhatsApp."
        onNavigate={onNavigate}
      />

      {/* Main Contact Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Official Contact Cards & Location Info (From Flyer) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Direct Phone Numbers Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Direct Voice & WhatsApp</h3>
                  <p className="text-[11px] text-slate-400">Lines open Monday to Saturday</p>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                {COMPANY_INFO.phones.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-xs">
                    <div>
                      <div className="font-semibold text-white">{item.number}</div>
                      <div className="text-[10px] text-slate-400">{item.label}</div>
                    </div>
                    <a
                      href={formatWhatsAppUrl("Hello Innovative Solutions, I am contacting you from your website", item.number)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white transition-colors text-[11px] font-semibold flex items-center gap-1"
                    >
                      <MessageCircle className="w-3 h-3" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Office Physical Address Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Office Location</h3>
                  <p className="text-[11px] text-slate-400">Walk-in visits & demonstrations</p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 space-y-1 text-xs">
                <div className="text-xs font-bold text-orange-400">
                  {COMPANY_INFO.address.shop}, {COMPANY_INFO.address.building}
                </div>
                <div className="text-slate-300">
                  Landmark: {COMPANY_INFO.address.landmark}
                </div>
                <div className="text-slate-400 text-[11px]">
                  {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}
                </div>
              </div>

              <div className="space-y-1 text-xs border-t border-slate-800 pt-2">
                <div className="font-semibold text-slate-300 flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-orange-500" />
                  <span>Operating Hours</span>
                </div>
                <p className="text-slate-400 text-[11px] pl-4.5">{COMPANY_INFO.operatingHours.weekdays}</p>
                <p className="text-slate-400 text-[11px] pl-4.5">{COMPANY_INFO.operatingHours.saturday}</p>
              </div>
            </div>

            {/* Email Section (Explicitly separated as requested) */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Email Inquiry Section</h3>
                  <p className="text-[11px] text-slate-400">Official proposals & billing communications</p>
                </div>
              </div>

              <form onSubmit={handleEmailSectionSubmit} className="space-y-2.5 text-xs">
                <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-300">
                  Direct Inbox: <a href={`mailto:${COMPANY_INFO.email}`} className="text-orange-400 font-semibold hover:underline">{COMPANY_INFO.email}</a>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Your Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@business.co.zw"
                    value={emailSender}
                    onChange={(e) => setEmailSender(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Subject</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Request for Formal Tender Proposal"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] text-slate-400">Message Body</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Enter formal email notes..."
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send via Email Client</span>
                </button>
              </form>
            </div>

          </div>

          {/* Right Column: WhatsApp Direct Consultation Form (As Requested: All forms go to WhatsApp) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl">
            
            {!isSent ? (
              <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
                <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" />
                      <span>Direct WhatsApp Dispatch</span>
                    </span>
                    <h2 className="text-lg font-bold text-white mt-0.5">Quick Project Inquiry</h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Submitting this form connects directly with our engineers on WhatsApp.
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tendai Chikore"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">Your Phone / WhatsApp *</label>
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
                    <label className="text-xs font-medium text-slate-300">Email Address (Optional)</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. tendai@company.co.zw"
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-slate-300">Service of Interest</label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                    >
                      {SERVICES.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                      <option value="General Consultation">General Consultation</option>
                      <option value="POS System Demonstration">POS System Demonstration</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-300">How can we assist your business? *</label>
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your requirements, retail store details, or web project..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <div className="text-[11px] text-slate-400">
                    Dispatches directly to WhatsApp hotline: <strong className="text-slate-200">{COMPANY_INFO.phones[0].number}</strong>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md shadow-emerald-600/20 inline-flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-8 text-center space-y-4">
                <div className="flex justify-center mx-auto">
                  <AnimatedCheck size={52} />
                </div>
                <h3 className="text-lg font-bold text-white">Opening WhatsApp for {name}...</h3>
                <p className="text-xs text-slate-300 max-w-sm mx-auto leading-relaxed">
                  Your inquiry regarding <strong className="text-orange-400">{subject}</strong> has been prepared. If WhatsApp didn't open automatically, click the button below.
                </p>

                <div className="pt-2 flex justify-center gap-2">
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setMessage('');
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium"
                  >
                    Send Another
                  </button>

                  <a
                    href={formatWhatsAppUrl(`Hello Innovative Solutions, I am following up on my inquiry for ${subject}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Re-open WhatsApp</span>
                  </a>
                </div>
              </div>
            )}

            {/* Interactive Directions Helper */}
            <div className="mt-6 pt-4 border-t border-slate-800 space-y-1.5">
              <h4 className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                <Navigation className="w-3.5 h-3.5 text-orange-500" />
                <span>Directions & Landmark Guide</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                When arriving at Badhella Arcade Mall, look for <strong className="text-white">Shop 3</strong> right beside <strong className="text-white">Easy Go Driving School</strong>. Ample secure parking is available for clients.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Toast Notification */}
      <Toast
        isOpen={toastInfo.open}
        onClose={() => setToastInfo(prev => ({ ...prev, open: false }))}
        title={toastInfo.title}
        message={toastInfo.message}
      />

    </div>
  );
};
