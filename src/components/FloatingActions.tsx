import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Phone, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

interface FloatingActionsProps {
  onOpenBooking: () => void;
  onOpenAssessment: () => void;
}

export const FloatingActions: React.FC<FloatingActionsProps> = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide tooltip automatically after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Tooltip for WhatsApp */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="pointer-events-auto bg-zinc-900 border border-zinc-800 text-zinc-200 px-3.5 py-2 rounded-xl shadow-2xl text-xs flex items-center gap-2 max-w-xs"
          >
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
            <span className="font-bold text-[11px] uppercase tracking-wider">Chat with Coach Deepak (ACSM)</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-zinc-500 hover:text-white text-[10px] ml-1 font-bold cursor-pointer"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2.5 pointer-events-auto">
        
        {/* Scroll To Top Button */}
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="p-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white shadow-lg cursor-pointer transition-transform hover:scale-105"
            aria-label="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}

        {/* Quick Phone Call Button */}
        <a
          href={`tel:${BUSINESS_INFO.phoneClean}`}
          className="p-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-lime-400 shadow-xl cursor-pointer transition-transform hover:scale-105"
          aria-label="Call Coach Deepak"
          title="Call Coach Deepak"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* Main WhatsApp Floating Trigger */}
        <a
          href={BUSINESS_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative p-3.5 rounded-lg bg-lime-400 hover:bg-lime-300 text-black shadow-2xl shadow-lime-400/30 cursor-pointer transition-all hover:scale-110 flex items-center justify-center group"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-black" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-lime-300 rounded-full border-2 border-black animate-ping" />
        </a>

      </div>

    </div>
  );
};
