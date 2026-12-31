import React, { useState } from 'react';
import { PageType, PortfolioItem, ClientItem } from '../types';
import { PORTFOLIO_ITEMS, REAL_CLIENTS, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ClientPhotoModal } from '../components/ClientPhotoModal';
import { Testimonials } from '../components/Testimonials';
import {
  FileText,
  Maximize2,
  MessageCircle,
  Eye,
  MapPin
} from 'lucide-react';

interface PortfolioPageProps {
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | ClientItem | null>(null);
  const [modalSource, setModalSource] = useState<'clients' | 'portfolio'>('clients');

  const filters = [
    { id: 'all', label: `All Projects (${PORTFOLIO_ITEMS.length})` },
    { id: 'web', label: `Web & E-Commerce (${PORTFOLIO_ITEMS.filter(i => i.category === 'web').length})` },
    { id: 'pos', label: `POS & Retail (${PORTFOLIO_ITEMS.filter(i => i.category === 'pos').length})` },
    { id: 'software', label: `Custom Software (${PORTFOLIO_ITEMS.filter(i => i.category === 'software').length})` }
  ];

  const filteredItems =
    activeFilter === 'all'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  return (
    <div className="w-full bg-black text-neutral-100">
      <PageHeaderBanner
        currentPage="portfolio"
        badge="Live Zimbabwe Portfolio"
        title="Our Clients & Featured"
        highlightedWord="Deployments"
        subtitle="Explore real systems, software platforms, and web portals engineered for Kimra Group of Schools, Gateway Church, Tintys Hardware, Cota Hardware, Rockbase Fencing, and local businesses."
        onNavigate={onNavigate}
      />

      {/* Verified Client Showcase */}
      <section className="bg-black py-20 border-b border-white/[0.06]">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
                Verified Client Deployments • Mutare & Zimbabwe
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
                Organizations Powered by Innovative Solutions
              </h2>
              <p className="text-sm text-neutral-400">
                Click any client poster or card below to view the full uncropped artwork and system deliverables.
              </p>
            </div>
            <button
              onClick={() =>
                openWhatsApp('Hello Innovative Solutions! I would like to join your roster of satisfied clients.')
              }
              className="px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs sm:text-sm font-semibold self-start sm:self-auto transition-colors inline-flex items-center gap-2 cursor-pointer shrink-0"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Partner with Us</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {REAL_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="bg-[#111111] border border-white/[0.08] hover:border-[#FF932E]/50 rounded-2xl overflow-hidden flex flex-col justify-between transition-all group"
              >
                <div
                  className="relative aspect-[16/11] bg-black overflow-hidden cursor-pointer"
                  onClick={() => {
                    setModalSource('clients');
                    setActiveModalItem(client);
                  }}
                >
                  <img
                    src={client.image}
                    alt={client.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-black/20 to-transparent opacity-85" />

                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-display font-semibold px-2.5 py-1 rounded-full bg-brand-gradient text-white uppercase tracking-wider">
                      {client.serviceProvided || client.categoryLabel}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-[2px]">
                    <div className="px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Full Poster</span>
                    </div>
                  </div>

                  <div className="absolute bottom-2.5 left-3 flex items-center gap-1 text-[11px] text-neutral-300">
                    <MapPin className="w-3 h-3 text-[#FF932E]" />
                    <span>{client.location}</span>
                  </div>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-display font-semibold text-white group-hover:text-[#FF932E] transition-colors">
                      {client.name}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1.5 line-clamp-2 leading-relaxed">
                      {client.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                    <span className="text-neutral-400">{client.metrics.label}</span>
                    <span className="font-display font-semibold text-[#FF932E]">{client.metrics.value}</span>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setModalSource('clients');
                      setActiveModalItem(client);
                    }}
                    className="flex-1 py-2 px-3 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-neutral-100 text-xs font-medium transition-colors flex items-center justify-center gap-1.5 border border-white/10 cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3 text-[#FF932E]" />
                    <span>View Work</span>
                  </button>
                  <button
                    onClick={() =>
                      openWhatsApp(
                        `Hello Innovative Solutions! I saw your real deployment for ${client.name} (${client.categoryLabel}) and would like to inquire for my organization.`
                      )
                    }
                    className="w-9 h-9 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                    title="Inquire on WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable Detailed Portfolio Grid */}
      <section className="bg-[#111111] py-20">
        <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-10">
          <div className="text-center space-y-2.5">
            <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
              Case Studies by Discipline
            </p>
            <h2 className="text-3xl sm:text-4xl font-display font-semibold text-white">
              Filter Deployments by Discipline
            </h2>
            <p className="text-sm text-neutral-400">
              Browse through websites, custom school software, Point-of-Sale systems, and mobile apps.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                  activeFilter === filter.id
                    ? 'bg-brand-gradient text-white'
                    : 'bg-black border border-white/10 text-neutral-400 hover:text-white hover:border-white/25'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#181818] border border-white/[0.08] hover:border-[#FF932E]/50 rounded-2xl overflow-hidden transition-all flex flex-col justify-between group"
              >
                <div>
                  <div
                    className="relative aspect-[16/11] overflow-hidden bg-black cursor-pointer"
                    onClick={() => {
                      setModalSource('portfolio');
                      setActiveModalItem(item);
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-transparent to-transparent opacity-85" />

                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-display font-semibold bg-brand-gradient text-white uppercase tracking-wider">
                        {item.categoryLabel}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-[2px]">
                      <div className="px-4 py-2 rounded-full bg-brand-gradient text-white text-xs font-semibold flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Full Poster & Details</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="text-xs font-display font-medium text-[#FF932E] uppercase tracking-wider">
                      {item.client}
                    </div>
                    <h3 className="text-lg font-display font-semibold text-white group-hover:text-[#FF932E] transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-black text-neutral-400 border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex gap-2.5">
                  <button
                    onClick={() => {
                      setModalSource('portfolio');
                      setActiveModalItem(item);
                    }}
                    className="flex-1 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] border border-white/10 text-white text-xs font-medium transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#FF932E]" />
                    <span>Case Details & Photo</span>
                  </button>
                  <button
                    onClick={() =>
                      openWhatsApp(
                        `Hello Innovative Solutions! I am interested in building a solution similar to your ${item.title} project for ${item.client}.`
                      )
                    }
                    className="w-10 h-10 rounded-full bg-[#25D366]/15 hover:bg-[#25D366] text-[#25D366] hover:text-black flex items-center justify-center transition-colors cursor-pointer"
                    title="Inquire on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Client Reviews */}
      <Testimonials onNavigate={onNavigate} />

      {activeModalItem && (
        <ClientPhotoModal
          item={activeModalItem}
          allItems={modalSource === 'clients' ? REAL_CLIENTS : filteredItems}
          onClose={() => setActiveModalItem(null)}
          onSelectNext={(item) => setActiveModalItem(item)}
          onSelectPrev={(item) => setActiveModalItem(item)}
        />
      )}
    </div>
  );
};
