import React, { useState } from 'react';
import { Star, CheckCircle2, ArrowRight, MessageCircle, UserCheck } from 'lucide-react';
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

  const filteredTestimonials = TESTIMONIALS.filter((item) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'education') {
      return (
        item.company.toLowerCase().includes('school') ||
        item.projectType.toLowerCase().includes('school')
      );
    }
    if (selectedCategory === 'retail') {
      return (
        item.company.toLowerCase().includes('hardware') ||
        item.company.toLowerCase().includes('fencing') ||
        item.projectType.toLowerCase().includes('pos') ||
        item.projectType.toLowerCase().includes('hardware')
      );
    }
    if (selectedCategory === 'community') {
      return (
        item.company.toLowerCase().includes('church') ||
        item.company.toLowerCase().includes('surgeries') ||
        item.projectType.toLowerCase().includes('church') ||
        item.projectType.toLowerCase().includes('health')
      );
    }
    return true;
  });

  return (
    <section className="bg-black py-24">
      <div className="w-full max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-display font-medium tracking-[0.24em] text-[#FF932E] uppercase">
              Verified Client Reviews
            </p>
            <h2 className="text-3xl sm:text-5xl font-display font-semibold text-white tracking-tight">
              Trusted by Zimbabwean Leaders & Growing Enterprises
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Read authentic feedback from school administrators, retail directors, pastors, and healthcare professionals who run their daily operations on our software and websites.
            </p>
          </div>

          {/* Rating Summary Pill */}
          <div className="bg-[#111111] border border-white/10 rounded-2xl px-6 py-4 flex items-center gap-6 shrink-0 self-start lg:self-auto">
            <div>
              <div className="flex items-center gap-1 text-[#FF932E]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#FF932E]" />
                ))}
              </div>
              <div className="text-sm font-display font-semibold text-white mt-1">
                4.9 / 5.0 Rating
              </div>
              <div className="text-xs text-neutral-400">180+ Satisfied Clients</div>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div>
              <div className="text-xs font-semibold text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#FF932E]" />
                <span>100% Verified</span>
              </div>
              <div className="text-xs text-neutral-400 mt-0.5">Real Organizations</div>
              <div className="text-[11px] text-neutral-500">Mutare & Zimbabwe</div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-medium tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-brand-gradient text-white'
                  : 'bg-[#111111] border border-white/10 text-neutral-400 hover:text-white hover:border-white/25'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTestimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-[#111111] border border-white/[0.08] hover:border-[#FF932E]/40 rounded-2xl p-7 flex flex-col justify-between transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#FF932E]">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FF932E]" />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-black border border-white/10 text-neutral-300 truncate max-w-[180px]">
                    {testimonial.projectType}
                  </span>
                </div>

                <p className="text-sm text-neutral-300 leading-relaxed">
                  “{testimonial.content}”
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-white/[0.08]">
                <div className="text-sm font-display font-semibold text-white flex items-center gap-1.5">
                  <span>{testimonial.clientName}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF932E] shrink-0" />
                </div>
                <div className="text-xs text-[#FF932E] font-medium mt-0.5">
                  {testimonial.company}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-400">
            <UserCheck className="w-4 h-4 text-[#FF932E] shrink-0" />
            <span>All reviews are authentic and verified with client leadership across Zimbabwe.</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {onNavigate && (
              <button
                onClick={() => onNavigate('portfolio')}
                className="px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.13] text-white text-xs font-medium transition-colors inline-flex items-center gap-2 border border-white/10 cursor-pointer"
              >
                <span>View All Client Posters & Systems</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF932E]" />
              </button>
            )}
            <a
              href={formatWhatsAppUrl(
                'Hello Innovative Solutions! I read your client reviews and would like to build a similar high-performance solution for my organization.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-black text-xs font-semibold transition-colors inline-flex items-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Inquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
