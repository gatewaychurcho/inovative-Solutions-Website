import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle, CheckCircle2, MapPin, ExternalLink } from 'lucide-react';
import { PortfolioItem, ClientItem } from '../types';
import { COMPANY_INFO, formatWhatsAppUrl } from '../data/companyData';

interface ClientPhotoModalProps {
  item: PortfolioItem | ClientItem | null;
  allItems: (PortfolioItem | ClientItem)[];
  onClose: () => void;
  onSelectNext?: (item: PortfolioItem | ClientItem) => void;
  onSelectPrev?: (item: PortfolioItem | ClientItem) => void;
}

export const ClientPhotoModal: React.FC<ClientPhotoModalProps> = ({
  item,
  allItems,
  onClose,
  onSelectNext,
  onSelectPrev
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const primaryPhoneClean = COMPANY_INFO.phones[0].number.replace(/[^0-9]/g, '');
  const clientName = 'client' in item ? item.client : item.name;
  const itemTitle = 'title' in item ? item.title : item.name;
  const categoryBadge = ('serviceProvided' in item && item.serviceProvided) 
    ? item.serviceProvided 
    : ('categoryLabel' in item && item.categoryLabel)
    ? item.categoryLabel
    : 'Enterprise System';
  const deliverables = item.deliverables || [];
  const imageUrl = item.image || '';

  const currentIndex = allItems.findIndex(i => i.id === item.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < allItems.length - 1;

  const handlePrev = () => {
    if (hasPrev && onSelectPrev) {
      onSelectPrev(allItems[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (hasNext && onSelectNext) {
      onSelectNext(allItems[currentIndex + 1]);
    }
  };

  const handleWhatsApp = () => {
    const message = `Hello Innovative Solutions! I am viewing your real client work for ${clientName} (${categoryBadge}) and would like to inquire about a similar solution for my organization.`;
    window.open(formatWhatsAppUrl(message), '_blank');
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/90 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div 
        className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl max-h-[95vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-800 bg-slate-950/80">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold bg-orange-500/15 text-orange-400 border border-orange-500/30 uppercase tracking-wider shrink-0">
              {categoryBadge}
            </span>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-bold text-white truncate">
                {clientName}
              </h3>
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 text-orange-400" />
                  {'location' in item ? item.location : 'Zimbabwe'}
                </span>
                <span>•</span>
                <span>Verified Client Deployment</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {/* Navigation buttons */}
            {hasPrev && (
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Previous client photo"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            <span className="text-[11px] text-slate-500 font-mono px-1">
              {currentIndex + 1} / {allItems.length}
            </span>
            {hasNext && (
              <button
                onClick={handleNext}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                title="Next client photo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Split view of full image + client details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto max-h-[calc(95vh-120px)] divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          
          {/* Uncropped Full Image Display */}
          <div className="lg:col-span-7 bg-black flex items-center justify-center p-3 sm:p-6 min-h-[320px] sm:min-h-[420px] relative group">
            <img
              src={imageUrl}
              alt={itemTitle}
              className="max-h-[65vh] w-auto max-w-full object-contain rounded-lg shadow-xl"
            />
            
            {/* Quick overlay controls */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] text-white/80 bg-black/60 backdrop-blur-xs px-3 py-1.5 rounded-lg opacity-90">
              <span className="truncate">{itemTitle}</span>
              <span className="text-orange-400 shrink-0 font-medium ml-2">Official Artwork & Flyer</span>
            </div>
          </div>

          {/* Client & Project Details Panel */}
          <div className="lg:col-span-5 p-5 sm:p-6 space-y-4 bg-slate-900/95 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-bold text-orange-400 uppercase tracking-wider">Project Summary</span>
                <h4 className="text-base sm:text-lg font-bold text-white mt-1">
                  {itemTitle}
                </h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Metrics if available */}
              {'metrics' in item && item.metrics && (
                <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-3">
                  <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1.5">
                    Verified Performance Impact
                  </div>
                  {Array.isArray(item.metrics) ? (
                    <div className="grid grid-cols-2 gap-2">
                      {item.metrics.map((m, idx) => (
                        <div key={idx} className="bg-slate-900 p-2 rounded-lg border border-slate-800">
                          <div className="text-sm font-black text-orange-400">{m.value}</div>
                          <div className="text-[10px] text-slate-400">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-900 p-2 rounded-lg border border-slate-800 flex items-center justify-between">
                      <div className="text-[11px] text-slate-400">{item.metrics.label}</div>
                      <div className="text-sm font-black text-orange-400">{item.metrics.value}</div>
                    </div>
                  )}
                </div>
              )}

              {/* Deliverables */}
              {deliverables.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-bold text-slate-200 uppercase tracking-wider">
                    Delivered Capabilities:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {deliverables.map((deliv, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-slate-300 bg-slate-950 p-2 rounded-lg border border-slate-800/70">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <button
                onClick={handleWhatsApp}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Inquire About A Similar System on WhatsApp</span>
              </button>

              <div className="text-[10px] text-center text-slate-500">
                Direct hotline: <strong className="text-slate-300">{COMPANY_INFO.phones[0].number}</strong> • Mutare Headquarters
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
