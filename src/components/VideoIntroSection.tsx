import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, Award, ShieldCheck, CheckCircle2, MessageCircle, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

interface VideoIntroSectionProps {
  onOpenBooking: () => void;
  onOpenAssessment: () => void;
}

export const VideoIntroSection: React.FC<VideoIntroSectionProps> = ({
  onOpenBooking,
  onOpenAssessment
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section id="intro-video" className="py-16 md:py-24 bg-zinc-950 text-white relative border-b border-zinc-900 overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-lime-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lime-400/10 border border-lime-400/25 text-lime-400 text-xs font-bold uppercase tracking-wider">
            <Play className="w-3.5 h-3.5 fill-lime-400" />
            <span>Featured Video Presentation</span>
          </div>

          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white">
            Watch How We <span className="text-lime-400">Transform Fitness</span>
          </h2>

          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Discover the philosophy behind Trainiq Wellness — science-backed, personalized training without the exorbitant cost of traditional gym personal trainers.
          </p>
        </div>

        {/* Video Player Card Container */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/90 shadow-2xl shadow-black/80"
          >
            {/* Embedded Responsive 16:9 YouTube Player */}
            <div className="relative aspect-video w-full bg-black">
              {!isPlaying ? (
                <div className="relative w-full h-full group cursor-pointer" onClick={() => setIsPlaying(true)}>
                  {/* High Quality YouTube Thumbnail */}
                  <img
                    src={`https://img.youtube.com/vi/${BUSINESS_INFO.youtubeVideoId}/maxresdefault.jpg`}
                    alt="Trainiq Wellness Coaching Video"
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      // Fallback to standard quality thumbnail if maxres is not available
                      (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${BUSINESS_INFO.youtubeVideoId}/hqdefault.jpg`;
                    }}
                  />
                  
                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40 group-hover:bg-black/20 transition-colors" />

                  {/* Big Glowing Play Button */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                    <motion.div
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-lime-400 text-black flex items-center justify-center shadow-[0_0_30px_rgba(163,230,53,0.6)] group-hover:bg-white transition-all cursor-pointer"
                    >
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-black text-black ml-1" />
                    </motion.div>
                    <span className="px-3.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white font-mono text-xs uppercase tracking-wider font-semibold">
                      Click To Play Video
                    </span>
                  </div>

                  {/* Bottom Video Badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-ping" />
                      <span className="text-xs font-bold uppercase tracking-wider text-white drop-shadow">
                        Trainiq Wellness • Official Introduction
                      </span>
                    </div>
                    <span className="text-[11px] text-zinc-300 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-white/10">
                      YouTube Video
                    </span>
                  </div>
                </div>
              ) : (
                <iframe
                  src={`https://www.youtube.com/embed/${BUSINESS_INFO.youtubeVideoId}?autoplay=1&rel=0&modestbranding=1`}
                  title="Trainiq Wellness - Deepak Vishwakarma"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>

            {/* Video Footer Details & CTAs */}
            <div className="p-6 sm:p-8 bg-zinc-900 border-t border-zinc-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-lime-400" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-lime-400">
                    ACSM Certified Coaching Excellence
                  </span>
                </div>
                <h3 className="font-display font-black text-xl text-white tracking-tight">
                  Guided By Deepak Vishwakarma
                </h3>
                <p className="text-xs text-zinc-400">
                  Evidence-based progressive overload, custom nutrition splits &amp; dedicated 1-on-1 weekly accountability.
                </p>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <button
                  onClick={onOpenAssessment}
                  className="flex-1 md:flex-none px-5 py-3 bg-lime-400 hover:bg-white text-black font-black uppercase text-xs tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-lime-400/20"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Start Free Quiz</span>
                </button>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 md:flex-none px-4 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold text-xs uppercase tracking-wider rounded-lg transition-colors flex items-center justify-center gap-2 border border-zinc-700"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
};
