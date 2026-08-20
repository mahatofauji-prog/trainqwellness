import React, { useState } from 'react';
import { Star, Quote, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/trainiqData';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-lime-400/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Verified Feedback</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Trusted by Real Clients <span className="text-lime-400">Across Mumbai</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Read how personalized programming, form feedback, and structured routines helped our clients achieve consistency and confidence.
          </p>
        </div>

        {/* Featured Testimonial Spotlight */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="p-8 sm:p-12 rounded-2xl bg-zinc-900 border border-zinc-800 relative shadow-2xl">
            <Quote className="absolute top-6 right-6 w-16 h-16 text-zinc-800 pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="relative shrink-0">
                <img
                  src={TESTIMONIALS[activeIndex].image}
                  alt={TESTIMONIALS[activeIndex].name}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border-2 border-lime-400 shadow-lg shadow-lime-400/10"
                />
                <div className="absolute -bottom-2 -right-2 p-1 rounded-full bg-lime-400 text-black">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-4 text-center sm:text-left flex-1">
                {/* Rating */}
                <div className="flex items-center justify-center sm:justify-start gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-xs text-zinc-400 ml-2 font-mono">5.0 VERIFIED CLIENT</span>
                </div>

                {/* Quote */}
                <p className="text-base sm:text-xl font-medium text-zinc-200 italic leading-relaxed">
                  &ldquo;{TESTIMONIALS[activeIndex].quote}&rdquo;
                </p>

                {/* Author Info */}
                <div>
                  <h3 className="font-display font-black text-lg uppercase tracking-tight text-white">
                    {TESTIMONIALS[activeIndex].name}
                  </h3>
                  <p className="text-xs text-lime-400 font-bold uppercase tracking-wider">
                    {TESTIMONIALS[activeIndex].role} • <span className="text-zinc-400">{TESTIMONIALS[activeIndex].highlight}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-between pt-8 mt-8 border-t border-zinc-800">
              <div className="flex items-center gap-1.5">
                {TESTIMONIALS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 transition-all cursor-pointer rounded-full ${
                      activeIndex === idx ? 'w-8 bg-lime-400' : 'w-2 bg-zinc-700'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="p-2.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="p-2.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 4 Cards Grid previewing all testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              onClick={() => setActiveIndex(idx)}
              className={`p-6 rounded-xl bg-zinc-900 border transition-all cursor-pointer flex flex-col justify-between ${
                activeIndex === idx
                  ? 'border-lime-400/80 bg-zinc-900 shadow-lg shadow-lime-400/10 ring-1 ring-lime-400/50'
                  : 'border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-lg object-cover border border-zinc-700"
                  />
                  <div>
                    <h4 className="font-display font-black text-sm uppercase tracking-tight text-white">{t.name}</h4>
                    <p className="text-[11px] text-zinc-400">{t.role}</p>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 line-clamp-3 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-zinc-800 flex items-center justify-between">
                <div className="flex text-amber-400 text-xs">
                  {'★'.repeat(5)}
                </div>
                <span className="text-[10px] text-lime-400 font-bold uppercase tracking-wider">{t.highlight}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
