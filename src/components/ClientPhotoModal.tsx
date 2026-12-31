import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, MessageCircle, CheckCircle2, MapPin } from 'lucide-react';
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

  const clientName = 'client' in item ? item.client : item.name;
  const itemTitle = 'title' in item ? item.title : item.name;
  const categoryBadge =
    'serviceProvided' in item && item.serviceProvided
      ? item.serviceProvided
      : 'categoryLabel' in item && item.categoryLabel
      ? item.categoryLabel
      : 'Enterprise System';
  const deliverables = item.deliverables || [];
  const imageUrl = item.image || '';

  const currentIndex = allItems.findIndex((i) => i.id === item.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < allItems.length - 1;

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-[#111111] border border-white/15 rounded-2xl overflow-hidden shadow-2xl max-h-[94vh] flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-white/10 bg-black">
          <div className="flex items-center gap-3 min-w-0">
            <span className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-display font-semibold bg-[#FF932E]/15 text-[#FF932E] border border-[#FF932E]/30 uppercase tracking-wider shrink-0">
              {categoryBadge}
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-display font-semibold text-white truncate">
                {clientName}
              </h3>
              <div className="flex items-center gap-2 text-[11px] text-neutral-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#FF932E]" />
                  {'location' in item ? item.location : 'Zimbabwe'}
                </span>
                <span>•</span>
                <span>Verified Client Deployment</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {hasPrev && (
              <button
                onClick={handlePrev}
                className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Previous client"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            {currentIndex >= 0 && (
              <span className="text-xs text-neutral-500 px-1.5">
                {currentIndex + 1} / {allItems.length}
              </span>
            )}
            {hasNext && (
              <button
                onClick={handleNext}
                className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Next client"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors ml-1 cursor-pointer"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto max-h-[calc(94vh-80px)] divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          <div className="lg:col-span-7 bg-black flex items-center justify-center p-4 sm:p-8 min-h-[320px] sm:min-h-[420px] relative">
            <img
              src={imageUrl}
              alt={itemTitle}
              className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-7 space-y-5 bg-[#111111] flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <span className="text-[11px] font-display font-medium text-[#FF932E] uppercase tracking-[0.2em]">
                  Project Summary
                </span>
                <h4 className="text-lg sm:text-xl font-display font-semibold text-white mt-1.5">
                  {itemTitle}
                </h4>
                <p className="text-sm text-neutral-300 mt-2.5 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {'metrics' in item && item.metrics && (
                <div className="bg-black border border-white/10 rounded-xl p-4">
                  <div className="text-[10px] uppercase font-display font-semibold text-neutral-400 tracking-[0.18em] mb-2.5">
                    Verified Performance Impact
                  </div>
                  {Array.isArray(item.metrics) ? (
                    <div className="grid grid-cols-2 gap-3">
                      {item.metrics.map((m, idx) => (
                        <div key={idx} className="bg-[#161616] p-3 rounded-lg border border-white/[0.08]">
                          <div className="text-base font-display font-semibold text-[#FF932E]">{m.value}</div>
                          <div className="text-[11px] text-neutral-400 mt-0.5">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-[#161616] p-3 rounded-lg border border-white/[0.08] flex items-center justify-between">
                      <div className="text-xs text-neutral-400">{item.metrics.label}</div>
                      <div className="text-base font-display font-semibold text-[#FF932E]">{item.metrics.value}</div>
                    </div>
                  )}
                </div>
              )}

              {deliverables.length > 0 && (
                <div className="space-y-2.5">
                  <div className="text-xs font-display font-semibold text-neutral-200 uppercase tracking-[0.16em]">
                    Delivered Capabilities
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {deliverables.map((deliv, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-xs text-neutral-300 bg-black p-2.5 rounded-lg border border-white/[0.08]"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF932E] shrink-0" />
                        <span className="truncate">{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-5 border-t border-white/10 space-y-2.5">
              <button
                onClick={handleWhatsApp}
                className="w-full py-3 px-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire About a Similar System on WhatsApp</span>
              </button>

              <div className="text-[11px] text-center text-neutral-500">
                Direct hotline: <strong className="text-neutral-300">{COMPANY_INFO.phones[0].number}</strong> • Mutare Headquarters
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
