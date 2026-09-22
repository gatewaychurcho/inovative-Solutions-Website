import React, { useState } from 'react';
import { MessageCircle, Phone, X, Send } from 'lucide-react';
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
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end">
      {/* Quick WhatsApp popup modal */}
      {isOpen && (
        <div className="mb-3 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 text-slate-100 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-2.5 mb-2 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold text-white uppercase tracking-wider">Direct WhatsApp Chat</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleSendToWhatsApp} className="space-y-2.5">
            <div>
              <label className="text-[10px] font-medium text-slate-400 block mb-1">Your Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Tinashe Moyo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-medium text-slate-400 block mb-1">WhatsApp / Phone Number</label>
              <input
                type="tel"
                placeholder="e.g. 0780 699 988"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-medium text-slate-400 block mb-1">Message</label>
              <textarea
                rows={2}
                required
                placeholder="How can we assist you?..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Send Message to WhatsApp</span>
            </button>
          </form>

          <div className="mt-2.5 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 text-center">
            Shop 3, Badhella Arcade Mall, Mutare • Hotlines: {COMPANY_INFO.phones[0].number}
          </div>
        </div>
      )}

      {/* Floating Trigger Button matching Screenshot 1 & 2 */}
      <button
        id="floating-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Send Message"
        className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] text-white shadow-xl shadow-orange-500/25 hover:scale-105 active:scale-95 transition-all font-bold text-xs tracking-wide cursor-pointer"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
        <span>Send Message</span>
        <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
      </button>
    </div>
  );
};
