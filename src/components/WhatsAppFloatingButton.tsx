import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';
import { COMPANY_INFO, formatWhatsAppUrl } from '../data/companyData';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Innovative Solutions!\n\n*Name:* ${name.trim() || 'Valued Customer'}\n*Phone:* ${phone.trim() || 'Not specified'}\n*Message:* ${message.trim() || 'I would like to inquire about your web design and digital marketing services.'}`;
    window.open(formatWhatsAppUrl(text), '_blank');
    setIsOpen(false);
    setMessage('');
  };

  return (
    <>
      {/* Floating CTA Button matching the exact design in the screenshots */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-2 bg-[#ea580c] hover:bg-[#c2410c] text-white px-4 py-2.5 rounded-lg text-xs font-bold shadow-xl shadow-orange-500/25 transition-all duration-200 hover:scale-105 active:scale-95"
          aria-label="Send Message"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span>Send Message</span>
          <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
        </button>
      </div>

      {/* Quick WhatsApp Inquiry Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-4 sm:p-6 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-5 space-y-4 animate-in slide-in-from-bottom-4 duration-200">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">Direct WhatsApp Chat</h3>
                  <p className="text-[10px] text-slate-400">Fast response from our technical team</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Form that sends to WhatsApp */}
            <form onSubmit={handleSendToWhatsApp} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-300">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tinashe Moyo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-300">Your Phone / WhatsApp (Optional)</label>
                <input
                  type="tel"
                  placeholder="e.g. 0771 445 642"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-medium text-slate-300">How can we help your business?</label>
                <textarea
                  rows={2}
                  required
                  placeholder="Briefly describe what you're looking for (website, SEO, POS, etc.)..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Start WhatsApp Conversation</span>
                </button>
              </div>

              <div className="text-center text-[10px] text-slate-500">
                Direct hotline: <strong className="text-slate-300">{COMPANY_INFO.phones[0].number}</strong>
              </div>
            </form>

          </div>
        </div>
      )}
    </>
  );
};
