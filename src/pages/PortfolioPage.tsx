import React, { useState } from 'react';
import { PageType, PortfolioItem, ClientItem } from '../types';
import { PORTFOLIO_ITEMS, COMPANY_INFO, REAL_CLIENTS, formatWhatsAppUrl } from '../data/companyData';
import { PageHeaderBanner } from '../components/PageHeaderBanner';
import { ClientPhotoModal } from '../components/ClientPhotoModal';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  Maximize2,
  MessageCircle,
  Building2,
  Eye,
  MapPin
} from 'lucide-react';

interface PortfolioPageProps {
  onNavigate: (page: PageType, serviceId?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<PortfolioItem | ClientItem | null>(null);

  const filters = [
    { id: 'all', label: 'All Projects (11)' },
    { id: 'web', label: 'Web & E-Commerce (6)' },
    { id: 'pos', label: 'POS & Retail (1)' },
    { id: 'software', label: 'Custom Software (4)' }
  ];

  const filteredItems = activeFilter === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeFilter);

  const openWhatsApp = (customMessage: string) => {
    window.open(formatWhatsAppUrl(customMessage), '_blank');
  };

  return (
    <div className="w-full space-y-12 pb-16">
      
      {/* Background Video Header Banner */}
      <PageHeaderBanner
        currentPage="portfolio"
        badge="Live Zimbabwe Portfolio"
        title="Our Clients & Featured"
        highlightedWord="Deployments"
        subtitle="Explore real systems, software platforms, and web portals engineered for Kimra Group of Schools, Gateway Church, Tintys Hardware, Cota Hardware, Rockbase Fencing, and local businesses."
        onNavigate={onNavigate}
      />

      {/* Verified Client Organizations in Mutare & Zimbabwe - Visual Photo Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-orange-400 uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>Verified Client Deployments • Mutare & Zimbabwe</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Organizations Powered by Innovative Solutions
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Click any client poster or card below to view the full uncropped artwork and system deliverables.
              </p>
            </div>
            <button
              onClick={() => openWhatsApp("Hello Innovative Solutions! I would like to join your roster of satisfied clients.")}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold self-start sm:self-auto transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-950/50"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Partner with Us</span>
            </button>
          </div>

          {/* 11 Real Client Cards with Actual Photos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {REAL_CLIENTS.map((client) => (
              <div 
                key={client.id}
                className="bg-slate-950 border border-slate-800/90 rounded-xl overflow-hidden flex flex-col justify-between hover:border-orange-500/60 transition-all group shadow-sm"
              >
                {/* Real Client Photo Header */}
                <div 
                  className="relative aspect-[16/11] bg-black overflow-hidden cursor-pointer"
                  onClick={() => setActiveModalItem(client)}
                >
                  <img
                    src={client.image}
                    alt={client.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-2.5 left-2.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-500 text-white shadow uppercase tracking-wider">
                      {client.serviceProvided || client.categoryLabel}
                    </span>
                  </div>

                  {/* Hover Inspect Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                    <div className="px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Full Poster</span>
                    </div>
                  </div>

                  {/* Location badge */}
                  <div className="absolute bottom-2 left-2.5 flex items-center gap-1 text-[10px] text-slate-300 font-medium">
                    <MapPin className="w-3 h-3 text-orange-400" />
                    <span>{client.location}</span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                      {client.name}
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {client.description}
                    </p>
                  </div>

                  {/* Metrics Banner */}
                  <div className="pt-2 border-t border-slate-800/80">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">{client.metrics.label}:</span>
                      <span className="font-bold text-emerald-400">{client.metrics.value}</span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="px-4 pb-4 pt-1 flex items-center gap-2">
                  <button
                    onClick={() => setActiveModalItem(client)}
                    className="flex-1 py-1.5 px-2 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-200 text-xs font-semibold transition-colors flex items-center justify-center gap-1 border border-slate-800"
                  >
                    <Maximize2 className="w-3 h-3 text-orange-400" />
                    <span>View Work</span>
                  </button>
                  <button
                    onClick={() => openWhatsApp(`Hello Innovative Solutions! I saw your real deployment for ${client.name} (${client.categoryLabel}) and would like to inquire for my organization.`)}
                    className="p-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white transition-colors"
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

      {/* Filter Tabs & Detailed Portfolio Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-white">
            Filter Deployments by Discipline
          </h2>
          <p className="text-xs text-slate-400">
            Browse through websites, custom school software, Point-of-Sale systems, and mobile apps.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pb-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-orange-500/50 transition-all flex flex-col justify-between group shadow-sm"
            >
              <div>
                {/* Photo container with zoom & inspect overlay */}
                <div 
                  className="relative aspect-[16/11] overflow-hidden bg-black cursor-pointer"
                  onClick={() => setActiveModalItem(item)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute top-3 left-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-500 text-white uppercase tracking-wider shadow">
                      {item.categoryLabel}
                    </span>
                  </div>

                  {/* Hover view button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px]">
                    <div className="px-3 py-1.5 rounded-lg bg-orange-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg">
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Full Poster & Details</span>
                    </div>
                  </div>

                  <div className="absolute bottom-2.5 right-3 text-[11px] text-slate-300 font-mono">
                    {item.client}
                  </div>
                </div>

                {/* Information */}
                <div className="p-5 space-y-2.5">
                  <div className="text-xs text-orange-400 font-semibold">{item.client}</div>
                  <h3 className="text-base font-bold text-white group-hover:text-orange-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="p-5 pt-0 flex gap-2">
                <button
                  onClick={() => setActiveModalItem(item)}
                  className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-orange-400" />
                  <span>Case Details & Photo</span>
                </button>
                <button
                  onClick={() => openWhatsApp(`Hello Innovative Solutions! I am interested in building a solution similar to your ${item.title} project for ${item.client}.`)}
                  className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white transition-colors"
                  title="Inquire on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox / Full Photo Modal */}
      {activeModalItem && (
        <ClientPhotoModal
          item={activeModalItem}
          allItems={REAL_CLIENTS}
          onClose={() => setActiveModalItem(null)}
          onSelectNext={(item) => setActiveModalItem(item)}
          onSelectPrev={(item) => setActiveModalItem(item)}
        />
      )}

    </div>
  );
};
