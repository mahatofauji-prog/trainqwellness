import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Calendar, Sparkles, Instagram, Facebook } from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenPayment: () => void;
  onOpenAssessment: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenPayment, onOpenAssessment }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Philosophy', href: '#why-choose-us' },
    { name: 'Plans', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Guides', href: '#articles' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800 py-2.5 sm:py-3 shadow-lg shadow-black/40'
          : 'bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-850/60 py-3 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-2 min-[360px]:px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-1.5 min-[360px]:gap-2">
          {/* Brand Logo & Name - Exact Match to Footer */}
          <a href="#" className="flex items-center gap-1.5 min-[360px]:gap-2.5 sm:gap-3 group shrink-0 min-w-0">
            <div className="w-7 h-7 min-[360px]:w-8 min-[360px]:h-8 sm:w-10 sm:h-10 rounded-lg bg-zinc-900 border border-zinc-800 p-0.5 sm:p-1 flex items-center justify-center shrink-0">
              <img
                src={BUSINESS_INFO.logo}
                alt="Trainiq Wellness Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="font-display font-black text-[13px] min-[360px]:text-sm sm:text-lg md:text-xl tracking-tight uppercase text-white whitespace-nowrap block leading-tight">
                TRAINIQ <span className="text-lime-400">WELLNESS</span>
              </span>
              {/* Tagline hidden on mobile header, shown on desktop only */}
              <p className="hidden md:block text-[10px] text-lime-400 font-mono tracking-wider whitespace-nowrap leading-none mt-0.5">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-lime-400 after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Quick Geometric CTA Actions & Social Links (Desktop) */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3">
            {/* Social Icons */}
            <div className="flex items-center gap-1.5 border-r border-zinc-800 pr-2.5 mr-0.5">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-pink-400 hover:border-pink-500/50 hover:bg-zinc-850 transition-all"
                title="Follow Trainiq Wellness on Instagram (@trainiqwellness)"
                aria-label="Follow Trainiq Wellness on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-blue-400 hover:border-blue-500/50 hover:bg-zinc-850 transition-all"
                title="Follow Trainiq Wellness on Facebook"
                aria-label="Follow Trainiq Wellness on Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>

            <a
              href={`tel:${BUSINESS_INFO.phoneClean}`}
              className="px-3 py-2 border border-zinc-700 hover:border-zinc-500 bg-zinc-900/80 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-1.5"
              title="Call Trainiq Wellness"
            >
              <Phone className="w-3.5 h-3.5 text-lime-400" />
              <span>Call Us</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 bg-emerald-950/70 border border-emerald-800/80 text-emerald-400 hover:bg-emerald-900/60 hover:text-emerald-300 text-xs font-bold uppercase tracking-widest transition-all flex items-center gap-1.5"
              title="WhatsApp Chat"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onOpenBooking}
              className="px-4 py-2 bg-lime-400 text-black text-xs font-black uppercase tracking-widest hover:bg-white transition-all shadow-md cursor-pointer flex items-center gap-1.5"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Session</span>
            </button>
          </div>

          {/* Mobile Actions: Instagram, Facebook, Book & Menu (Always visible & responsive) */}
          <div className="flex lg:hidden items-center gap-1 min-[360px]:gap-1.5 sm:gap-2 shrink-0">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 min-[360px]:p-1.5 rounded bg-zinc-900 border border-zinc-800 text-pink-400 hover:border-pink-500/50 hover:bg-zinc-850 transition-colors"
              title="Follow on Instagram"
              aria-label="Instagram"
            >
              <Instagram className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4" />
            </a>
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1 min-[360px]:p-1.5 rounded bg-zinc-900 border border-zinc-800 text-blue-400 hover:border-blue-500/50 hover:bg-zinc-850 transition-colors"
              title="Follow on Facebook"
              aria-label="Facebook"
            >
              <Facebook className="w-3.5 h-3.5 min-[360px]:w-4 min-[360px]:h-4" />
            </a>
            <button
              onClick={onOpenBooking}
              className="px-2 min-[360px]:px-2.5 py-1 min-[360px]:py-1.5 bg-lime-400 text-black text-[11px] min-[360px]:text-xs font-black uppercase tracking-wider cursor-pointer hover:bg-white transition-colors"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 min-[360px]:p-1.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5 text-lime-400" />
              ) : (
                <Menu className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 pb-5 border-t border-zinc-800 bg-zinc-950/98 rounded-xl p-4 shadow-2xl space-y-4">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-lime-400 hover:bg-zinc-900 rounded transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Mobile Social Channels */}
            <div className="p-3 bg-zinc-900/90 rounded-lg border border-zinc-800 space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block">
                Official Social Profiles
              </span>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2 rounded bg-zinc-950 border border-zinc-800 text-xs font-bold text-zinc-200 hover:text-pink-400 hover:border-pink-500/40 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-400 shrink-0" />
                  <span className="truncate">Instagram</span>
                </a>
                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2 rounded bg-zinc-950 border border-zinc-800 text-xs font-bold text-zinc-200 hover:text-blue-400 hover:border-blue-500/40 transition-colors"
                >
                  <Facebook className="w-4 h-4 text-blue-400 shrink-0" />
                  <span className="truncate">Facebook</span>
                </a>
              </div>
            </div>

            <div className="pt-2 border-t border-zinc-850 grid grid-cols-2 gap-2">
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-zinc-900 text-zinc-300 text-xs font-bold uppercase tracking-wider border border-zinc-800"
              >
                <Phone className="w-4 h-4 text-lime-400" />
                Call Coach
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-xs font-bold uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAssessment();
                }}
                className="w-full py-2.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300 hover:border-lime-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-lime-400" />
                <span>Fitness Quiz</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-2.5 rounded bg-lime-400 text-black text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-white"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Now</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
