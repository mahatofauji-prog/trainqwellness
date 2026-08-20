import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, 
  MessageCircle, 
  Play, 
  Sparkles, 
  ChevronLeft,
  ChevronRight,
  Pause,
  Calendar,
  CheckCircle2
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

// Direct asset imports of the uploaded images for the Hero Background
import heroImg1 from '../assets/hero/file_0000000072a8820b8d2dbb0b1aa249db.png';
import heroImg2 from '../assets/hero/inbound4333944796960479556.jpg';
import heroImg3 from '../assets/hero/inbound3319513984442121758.webp';
import heroImg4 from '../assets/hero/inbound6681522819170169154.webp';
import heroImg5 from '../assets/hero/inbound7613949634814913050.webp';
import heroImg6 from '../assets/hero/inbound9019228491506698004.webp';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenAssessment: () => void;
  onOpenVideo: () => void;
}

interface HeroSlide {
  id: string;
  image: string;
  badge: string;
  heading: string;
  subheading: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: heroImg1,
    badge: 'ACSM Certified Science • Mumbai',
    heading: 'Personalized Fitness. Without The Cost.',
    subheading: 'Science-backed workout splits and nutrition guidance built around your exact goals and lifestyle.'
  },
  {
    id: 'slide-2',
    image: heroImg2,
    badge: 'Form & Injury Prevention',
    heading: 'Precision Technique & Form Guidance',
    subheading: 'Detailed exercise video reviews and biomechanical adjustments for safe, pain-free lifting.'
  },
  {
    id: 'slide-3',
    image: heroImg3,
    badge: 'Strength & Conditioning',
    heading: 'Progressive Overload Built For You',
    subheading: 'Structured progression models for guaranteed muscle hypertrophy, strength gain, and body recomposition.'
  },
  {
    id: 'slide-4',
    image: heroImg4,
    badge: '1-on-1 Mentorship',
    heading: 'Weekly 1-on-1 Direct Accountability',
    subheading: 'Continuous WhatsApp support, weekly check-in forms, and live plan adjustments.'
  },
  {
    id: 'slide-5',
    image: heroImg5,
    badge: 'Specialized Protocols',
    heading: 'PCOS, Fat Loss & Health Adaptations',
    subheading: 'Targeted protocols for hormonal balance, fat loss, and sustainable long-term healthy habits.'
  },
  {
    id: 'slide-6',
    image: heroImg6,
    badge: 'Gym & Home Flexibility',
    heading: 'Tailored Plans For Any Equipment',
    subheading: 'No costly gym trainer retainers. Get elite guidance whether training at home or a commercial gym.'
  }
];

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenAssessment, onOpenVideo }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section 
      id="hero-section" 
      className="relative min-h-[90vh] lg:min-h-[96vh] flex items-center justify-between overflow-hidden bg-black select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* ========================================================================= */}
      {/* 100% FULL-BLEED BACKGROUND SLIDESHOW WITH SMOOTH CROSSFADE & ZOOM        */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 bg-black">
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ 
              opacity: 1, 
              scale: 1.0,
              transition: { 
                opacity: { duration: 1.0, ease: 'easeInOut' },
                scale: { duration: 5.5, ease: 'easeOut' }
              } 
            }}
            exit={{ 
              opacity: 0,
              scale: 0.98,
              transition: { duration: 0.9, ease: 'easeInOut' }
            }}
            className="absolute inset-0 w-full h-full"
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.heading}
              className="w-full h-full object-cover object-center md:object-[center_20%] filter brightness-90 contrast-105 saturate-105"
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>

        {/* Minimal Gradient Overlays so the background image is clearly visible while text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30 md:bg-gradient-to-r md:from-black/85 md:via-black/45 md:to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 to-transparent pointer-events-none" />
      </div>

      {/* ========================================================================= */}
      {/* FOREGROUND HERO CONTENT                                                   */}
      {/* ========================================================================= */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-28 lg:py-36">
        <div className="max-w-2xl text-left space-y-6">
          
          {/* Animated Slide Badge */}
          <motion.div
            key={`badge-${currentSlide.id}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-black/60 backdrop-blur-md border border-lime-400/50 rounded-full shadow-lg"
          >
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
            <span className="text-[11px] uppercase font-bold tracking-wider text-lime-400">
              {currentSlide.badge}
            </span>
          </motion.div>

          {/* Animated Main Headline with Strong Drop Shadow for Clarity */}
          <motion.h1
            key={`heading-${currentSlide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.02] tracking-tight uppercase text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]"
          >
            {currentSlide.heading.includes('Without The Cost') ? (
              <>
                Personalized <span className="text-lime-400 drop-shadow-[0_0_20px_rgba(163,230,53,0.4)]">Fitness.</span> <br />
                Without the <span className="text-zinc-300 italic">Cost.</span>
              </>
            ) : (
              currentSlide.heading
            )}
          </motion.h1>

          {/* Subheading */}
          <motion.p
            key={`sub-${currentSlide.id}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-zinc-200 text-base sm:text-lg leading-relaxed max-w-xl font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]"
          >
            {currentSlide.subheading}
          </motion.p>

          {/* Key Value Points */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-md text-xs text-zinc-100 font-semibold shadow">
              <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
              <span>Custom Workout Splits</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-md text-xs text-zinc-100 font-semibold shadow">
              <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
              <span>Nutrition &amp; Macro Guidance</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-md text-xs text-zinc-100 font-semibold shadow">
              <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
              <span>Weekly 1-on-1 Support</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-3">
            <button
              onClick={onOpenAssessment}
              className="px-6 py-4 bg-lime-400 hover:bg-white text-black font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-lime-400/25 flex items-center justify-center gap-2 cursor-pointer group"
              id="hero-quiz-btn"
            >
              <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition-transform" />
              <span>Start Fitness Quiz</span>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 border border-zinc-600 hover:border-lime-400 bg-black/60 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg hover:bg-black/80"
              id="hero-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>Chat on WhatsApp</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="px-5 py-4 border border-zinc-700 hover:border-zinc-400 bg-black/40 backdrop-blur-md text-zinc-200 hover:text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
              id="hero-book-session-btn"
            >
              <Calendar className="w-4 h-4 text-lime-400" />
              <span>Book Consultation</span>
            </button>
          </div>

          {/* Metrics Row */}
          <div className="flex items-center gap-6 pt-4 border-t border-white/10 max-w-md">
            <div>
              <span className="font-display font-black text-2xl sm:text-3xl text-white drop-shadow">500+</span>
              <span className="block text-[10px] text-zinc-300 uppercase tracking-wider font-bold">Clients Coached</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div>
              <span className="font-display font-black text-2xl sm:text-3xl text-lime-400 drop-shadow">100%</span>
              <span className="block text-[10px] text-zinc-300 uppercase tracking-wider font-bold">Custom Plans</span>
            </div>
            <div className="w-px h-8 bg-white/20" />
            <div>
              <span className="font-display font-black text-2xl sm:text-3xl text-white drop-shadow">4.9 / 5</span>
              <span className="block text-[10px] text-zinc-300 uppercase tracking-wider font-bold">Client Rating</span>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================================= */}
      {/* FLOATING PREV / NEXT ARROWS OVER HERO BACKGROUND                          */}
      {/* ========================================================================= */}
      <div className="absolute right-4 md:right-8 bottom-12 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md p-1.5 rounded-full border border-white/15 shadow-xl">
        <button
          onClick={prevSlide}
          className="p-2.5 rounded-full bg-zinc-900/80 hover:bg-lime-400 hover:text-black text-white transition-all cursor-pointer"
          aria-label="Previous Slide"
          id="hero-prev-btn"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          onClick={() => setIsPaused(!isPaused)}
          className="px-3 py-1.5 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 text-xs font-mono flex items-center gap-1 cursor-pointer"
          title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
          id="hero-pause-btn"
        >
          {isPaused ? <Play className="w-3 h-3 text-lime-400 fill-lime-400" /> : <Pause className="w-3 h-3 text-zinc-300" />}
          <span>{currentIndex + 1}/{HERO_SLIDES.length}</span>
        </button>

        <button
          onClick={nextSlide}
          className="p-2.5 rounded-full bg-zinc-900/80 hover:bg-lime-400 hover:text-black text-white transition-all cursor-pointer"
          aria-label="Next Slide"
          id="hero-next-btn"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Slide Navigation Dots at Bottom */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => setCurrentIndex(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              currentIndex === idx 
                ? 'w-8 bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.8)]' 
                : 'w-2 bg-white/40 hover:bg-white/70'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Continuous Animated Slide Progress Bar at very bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/60 z-20 overflow-hidden">
        <motion.div
          key={currentIndex + (isPaused ? '-paused' : '-active')}
          initial={{ width: '0%' }}
          animate={{ width: isPaused ? '0%' : '100%' }}
          transition={{ duration: isPaused ? 0 : 4.5, ease: 'linear' }}
          className="h-full bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.9)]"
        />
      </div>

    </section>
  );
};
