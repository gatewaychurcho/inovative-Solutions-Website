import React, { useState } from 'react';
import { Star, Quote, CheckCircle2, ArrowRight, MessageCircle, Building2, Sparkles, UserCheck } from 'lucide-react';
import { TESTIMONIALS, formatWhatsAppUrl } from '../data/companyData';
import { PageType } from '../types';

interface TestimonialsProps {
  onNavigate?: (page: PageType) => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Reviews (8)' },
    { id: 'education', label: 'Schools & Education (3)' },
    { id: 'retail', label: 'Retail & POS (3)' },
    { id: 'community', label: 'Faith & Healthcare (2)' }
  ];

  const filteredTestimonials = TESTIMONIALS.filter(item => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'education') {
      return item.company.toLowerCase().includes('school') || item.projectType.toLowerCase().includes('school');
    }
    if (selectedCategory === 'retail') {
      return item.company.toLowerCase().includes('hardware') || item.company.toLowerCase().includes('fencing') || item.projectType.toLowerCase().includes('pos') || item.projectType.toLowerCase().includes('hardware');
    }
    if (selectedCategory === 'community') {
      return item.company.toLowerCase().includes('church') || item.company.toLowerCase().includes('surgeries') || item.projectType.toLowerCase().includes('church') || item.projectType.toLowerCase().includes('health');
    }
    return true;
  });

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 md:p-10 space-y-8 relative overflow-hidden shadow-xl">
        
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verified Client Reviews</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Trusted by Zimbabwean Leaders & Growing Enterprises
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Read authentic feedback from school administrators, retail directors, pastors, and healthcare professionals who run their daily operations on our software and websites.
            </p>
          </div>

          {/* Social Proof Stats Pill */}
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 flex items-center gap-4 shrink-0">
            <div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <div className="text-xs font-bold text-white mt-1">4.9 / 5.0 Rating</div>
              <div className="text-[10px] text-slate-400">180+ Satisfied Clients</div>
            </div>
            <div className="h-10 w-px bg-slate-800" />
            <div>
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>100% Verified</span>
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5">Real Organizations</div>
              <div className="text-[10px] text-slate-500">Mutare & Zimbabwe</div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-950/90 border border-slate-800/90 rounded-xl p-5 flex flex-col justify-between hover:border-orange-500/50 transition-all duration-200 group relative shadow-sm"
            >
              <div className="space-y-3">
                {/* Header: Rating & Project Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-orange-400 truncate max-w-[170px]">
                    {testimonial.projectType}
                  </span>
                </div>

                {/* Quote Body */}
                <div className="relative pt-1">
                  <Quote className="w-6 h-6 text-slate-800 absolute -top-1 -left-1 -z-0 opacity-60 group-hover:text-orange-500/20 transition-colors" />
                  <p className="text-xs text-slate-300 relative z-10 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                </div>
              </div>

              {/* Author & Affiliation Details */}
              <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5 truncate">
                    <span>{testimonial.clientName}</span>
                    <span title="Verified Client" className="inline-flex shrink-0">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    </span>
                  </div>
                  <div className="text-[11px] text-orange-400 font-semibold truncate mt-0.5">
                    {testimonial.company}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">
                    {testimonial.role}
                  </div>
                </div>

                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-orange-400 group-hover:border-orange-500/30 transition-colors shrink-0">
                  <Building2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action Strip */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <UserCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>All reviews are authentic and verified with client leadership across Zimbabwe.</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onNavigate && (
              <button
                onClick={() => onNavigate('portfolio')}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors flex items-center gap-1.5 border border-slate-700"
              >
                <span>View All Client Posters & Systems</span>
                <ArrowRight className="w-3.5 h-3.5 text-orange-400" />
              </button>
            )}
            <a
              href={formatWhatsAppUrl("Hello Innovative Solutions! I read your client reviews and would like to build a similar high-performance solution for my organization.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-950/50"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-white" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
