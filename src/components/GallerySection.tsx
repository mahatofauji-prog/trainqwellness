import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/trainiqData';
import { GalleryItem } from '../types';

interface GallerySectionProps {
  onOpenLightbox: (item: GalleryItem, index: number) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onOpenLightbox }) => {
  const [filter, setFilter] = useState<'all' | 'workout' | 'coaching' | 'progress'>('all');

  const filteredItems = filter === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Live Training Action</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Client Progress &amp; <span className="text-lime-400">Training Gallery</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Real workouts, authentic technique coaching, and progress moments captured in Mumbai with Coach Deepak.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { key: 'all', label: 'All Photos' },
            { key: 'workout', label: 'Workouts & Exercises' },
            { key: 'coaching', label: 'Technique & Posture' },
            { key: 'progress', label: 'Strength & Progress' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key as any)}
              className={`px-4 py-2 text-xs font-black uppercase tracking-wider transition-all cursor-pointer rounded-lg ${
                filter === tab.key
                  ? 'bg-lime-400 text-black shadow-md shadow-lime-400/20'
                  : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gallery Bento Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item, idx) => {
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-xl overflow-hidden aspect-square bg-zinc-900 border border-zinc-800 hover:border-lime-400/50 cursor-pointer shadow-lg"
                onClick={() => onOpenLightbox(item, idx)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 filter brightness-95 group-hover:brightness-100"
                  loading="lazy"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-between">
                  <div className="self-end p-2 rounded bg-zinc-900/90 text-lime-400 border border-zinc-700">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-lime-400">
                      {item.category}
                    </span>
                    <p className="font-display font-bold text-xs sm:text-sm text-white line-clamp-2 mt-0.5">
                      {item.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
