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
  MessageCircle,
  Navigation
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

  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');
  const [emailSender, setEmailSender] = useState('');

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
    const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      emailSubject || 'Inquiry from Website'
    )}&body=${encodeURIComponent(`From: ${emailSender}\n\n${emailBody}`)}`;
    window.location.href = mailtoUrl;
    setToastInfo({
      open: true,
      title: 'Email Client Opened!',
      message: `Drafting message to ${COMPANY_INFO.email}`
    });
  };

  return (
    <div className="w-full bg-black text-neutral-100">
      <PageHeaderBanner
        currentPage="contact"
        badge="Mutare Headquarters"
        title="Contact Innovative"
        highlightedWord="Solutions"
        subtitle="Visit our office at Badhella Arcade Mall, Mutare or chat instantly with our technical engineers via WhatsApp."
        onNavigate={onNavigate}
      />

      <section className="bg-black py-20">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Contact Info & Email */}
            <div className="lg:col-span-5 space-y-6">
              {/* Direct Phone Numbers */}
              <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black border border-[#FF932E]/30 flex items-center justify-center text-[#FF932E]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-display font-semibold text-white uppercase tracking-[0.16em]">
                      Direct Voice & WhatsApp
                    </h3>
                    <p className="text-xs text-neutral-400">Lines open Monday to Saturday</p>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {COMPANY_INFO.phones.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3.5 rounded-xl bg-black border border-white/[0.08]"
                    >
                      <div>
                        <div className="text-sm font-semibold text-white">{item.number}</div>
                        <div className="text-xs text-neutral-400">{item.label}</div>
                      </div>
                      <a
                        href={formatWhatsAppUrl(
                          'Hello Innovative Solutions, I am contacting you from your website',
                          item.number
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black transition-colors text-xs font-semibold flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Physical Office Address */}
              <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black border border-[#FF932E]/30 flex items-center justify-center text-[#FF932E]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-display font-semibold text-white uppercase tracking-[0.16em]">
                      Office Location
                    </h3>
                    <p className="text-xs text-neutral-400">Walk-in visits & demonstrations</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-black border border-white/[0.08] space-y-1 text-sm">
                  <div className="font-semibold text-[#FF932E]">
                    {COMPANY_INFO.address.shop}, {COMPANY_INFO.address.building}
                  </div>
                  <div className="text-neutral-300 text-xs">
                    Landmark: {COMPANY_INFO.address.landmark}
                  </div>
                  <div className="text-neutral-400 text-xs">
                    {COMPANY_INFO.address.city}, {COMPANY_INFO.address.country}
                  </div>
                </div>

                <div className="space-y-1.5 text-xs border-t border-white/10 pt-3">
                  <div className="font-semibold text-neutral-200 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#FF932E]" />
                    <span>Operating Hours</span>
                  </div>
                  <p className="text-neutral-400 pl-5.5">{COMPANY_INFO.operatingHours.weekdays}</p>
                  <p className="text-neutral-400 pl-5.5">{COMPANY_INFO.operatingHours.saturday}</p>
                </div>
              </div>

              {/* Separated Email Inquiry Section */}
              <div className="bg-[#111111] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-black border border-[#FF932E]/30 flex items-center justify-center text-[#FF932E]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-xs font-display font-semibold text-white uppercase tracking-[0.16em]">
                      Email Inquiry Section
                    </h3>
                    <p className="text-xs text-neutral-400">Official proposals & billing communications</p>
                  </div>
                </div>

                <form onSubmit={handleEmailSectionSubmit} className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-black border border-white/[0.08] text-neutral-300">
                    Direct Inbox:{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#FF932E] font-semibold hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>

                  <div className="space-y-1">
                    <label className="text-neutral-400">Your Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="name@business.co.zw"
                      value={emailSender}
                      onChange={(e) => setEmailSender(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-neutral-400">Subject</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Request for Formal Tender Proposal"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-neutral-400">Message Body</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Enter formal email notes..."
                      value={emailBody}
                      onChange={(e) => setEmailBody(e.target.value)}
                      className="w-full bg-black border border-white/15 rounded-xl p-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] border border-white/15 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#FF932E]" />
                    <span>Send via Email Client</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Right Column: Direct WhatsApp Consultation Form */}
            <div className="lg:col-span-7 bg-[#111111] border border-white/10 rounded-2xl p-7 sm:p-9">
              {!isSent ? (
                <form onSubmit={handleWhatsAppSubmit} className="space-y-5">
                  <div className="border-b border-white/10 pb-5 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-display font-medium text-[#FF932E] uppercase tracking-[0.2em]">
                        Direct WhatsApp Dispatch
                      </span>
                      <h2 className="text-2xl font-display font-semibold text-white mt-1">
                        Quick Project Inquiry
                      </h2>
                      <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                        Submitting this form connects directly with our engineers on WhatsApp.
                      </p>
                    </div>
                    <div className="w-11 h-11 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center text-[#25D366] shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-neutral-300">Your Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tendai Chikore"
                        className="w-full bg-black border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-neutral-300">Your Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 0713 475 131"
                        className="w-full bg-black border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-neutral-300">Email Address (Optional)</label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. tendai@company.co.zw"
                        className="w-full bg-black border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-neutral-300">Service of Interest</label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-black border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF932E]"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="General Consultation">General Consultation</option>
                        <option value="POS System Demonstration">POS System Demonstration</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-neutral-300">
                      How can we assist your business? *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your requirements, retail store details, or web project..."
                      className="w-full bg-black border border-white/15 rounded-xl p-4 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                    <div className="text-xs text-neutral-400">
                      Dispatches directly to WhatsApp hotline:{' '}
                      <strong className="text-white">{COMPANY_INFO.phones[0].number}</strong>
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-semibold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-12 text-center space-y-5">
                  <div className="flex justify-center mx-auto">
                    <AnimatedCheck size={56} />
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-white">
                    Opening WhatsApp for {name}...
                  </h3>
                  <p className="text-sm text-neutral-300 max-w-sm mx-auto leading-relaxed">
                    Your inquiry regarding <strong className="text-[#FF932E]">{subject}</strong> has been prepared. If WhatsApp didn't open automatically, click the button below.
                  </p>

                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => {
                        setIsSent(false);
                        setMessage('');
                      }}
                      className="px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-white text-xs font-medium cursor-pointer"
                    >
                      Send Another
                    </button>

                    <a
                      href={formatWhatsAppUrl(
                        `Hello Innovative Solutions, I am following up on my inquiry for ${subject}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs font-semibold inline-flex items-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Re-open WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Directions Helper */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-2">
                <h4 className="text-xs font-display font-semibold text-neutral-200 uppercase tracking-[0.16em] flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[#FF932E]" />
                  <span>Directions & Landmark Guide</span>
                </h4>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  When arriving at Badhella Arcade Mall, look for <strong className="text-white">Shop 3</strong> right beside{' '}
                  <strong className="text-white">Easy Go Driving School</strong>. Ample secure parking is available for clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Toast
        isOpen={toastInfo.open}
        onClose={() => setToastInfo((prev) => ({ ...prev, open: false }))}
        title={toastInfo.title}
        message={toastInfo.message}
      />
    </div>
  );
};
