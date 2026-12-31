import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO, formatWhatsAppUrl } from '../data/companyData';

export const WhatsAppButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSendToWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Innovative Solutions!\n\n*Name:* ${name.trim() || 'Valued Customer'}\n*Phone:* ${phone.trim() || 'Not specified'}\n*Message:* ${message.trim() || 'I would like to inquire about your services.'}`;
    window.open(formatWhatsAppUrl(text), '_blank');
    setIsOpen(false);
    setMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {isOpen && (
        <div className="mb-3 w-80 bg-[#121212] border border-white/15 rounded-2xl shadow-2xl p-5 text-neutral-100">
          <div className="flex items-center justify-between pb-3 mb-3.5 border-b border-white/10">
            <div>
              <span className="text-xs font-display font-semibold text-white uppercase tracking-[0.15em]">
                Direct WhatsApp
              </span>
              <p className="text-[11px] text-neutral-400 mt-0.5">Typically replies in minutes</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-neutral-400 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSendToWhatsApp} className="space-y-3">
            <div>
              <label className="text-[11px] font-medium text-neutral-400 block mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Tinashe Moyo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium text-neutral-400 block mb-1">WhatsApp / Phone Number</label>
              <input
                type="tel"
                placeholder="e.g. 0713 475 131"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-black border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
              />
            </div>

            <div>
              <label className="text-[11px] font-medium text-neutral-400 block mb-1">Message</label>
              <textarea
                rows={2}
                required
                placeholder="How can we assist you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-black border border-white/15 rounded-xl p-2.5 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-[#FF932E]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black font-semibold text-xs tracking-wide transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Send Message on WhatsApp</span>
            </button>
          </form>

          <div className="mt-3 pt-3 border-t border-white/10 text-[11px] text-neutral-500 text-center">
            Shop 3, Badhella Arcade Mall • {COMPANY_INFO.phones[0].number}
          </div>
        </div>
      )}

      {/* Editorial Orange Floating Trigger Pill */}
      <button
        id="floating-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Send Message"
        className="flex items-center gap-2 px-5 py-3 rounded-full bg-brand-gradient text-white shadow-xl shadow-black/60 hover:scale-[1.03] active:scale-[0.98] transition-all font-display font-medium text-xs tracking-[0.08em] uppercase cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Send Message</span>
      </button>
    </div>
  );
};
