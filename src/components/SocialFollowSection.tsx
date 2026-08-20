import React from 'react';
import { 
  Instagram, 
  Facebook, 
  MessageCircle, 
  ExternalLink, 
  Sparkles, 
  Award,
  Video, 
  Users,
  CheckCircle2,
  TrendingUp,
  Share2
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

export const SocialFollowSection: React.FC = () => {
  return (
    <section id="social-community" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900 overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-lime-400/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">
              Community &amp; Daily Coaching Cues
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Follow <span className="text-lime-400">Trainiq Wellness</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Join our growing community on social media for daily biomechanical cues, workout form breakdowns, fitness science, and student milestones.
          </p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* 1. Instagram Profile Card */}
          <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between hover:border-pink-500/40 transition-all duration-300 group shadow-xl">
            <div className="space-y-6">
              
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-pink-400 group-hover:scale-105 group-hover:border-pink-500/50 transition-all shadow-inner">
                    <Instagram className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-pink-500/10 text-pink-400 border border-pink-500/20">
                      Official Instagram
                    </span>
                    <h3 className="font-display font-black text-xl text-white uppercase tracking-tight mt-1">
                      {BUSINESS_INFO.instagramHandle}
                    </h3>
                    <p className="text-xs text-zinc-400">Trainiq Wellness</p>
                  </div>
                </div>

                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-pink-400 hover:border-pink-500/40 transition-colors"
                  aria-label="Open Instagram Profile in New Tab"
                  title="Open Instagram"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Description */}
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                Watch bite-sized exercise tutorials, proper biomechanical lifting cues, daily fitness tips, and real client progress reels by Coach Deepak.
              </p>

              {/* Value Bullet Points */}
              <ul className="space-y-2.5 pt-1">
                <li className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Daily Exercise Technique &amp; Posture Breakdown Reels</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Client Physique Progress &amp; Fat Loss Case Studies</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Q&amp;A Stories &amp; Daily Workout Inspiration</span>
                </li>
              </ul>

              {/* Topic Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['#WorkoutForm', '#Hypertrophy', '#ACSMFitness', '#PostureFix', '#MumbaiFitness'].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA Button */}
            <div className="pt-6 mt-6 border-t border-zinc-800">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-lg bg-gradient-to-r from-pink-600 via-rose-600 to-amber-600 hover:from-pink-500 hover:to-amber-500 text-white font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-pink-600/20 transition-all cursor-pointer"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 2. Facebook Profile Card */}
          <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500/40 transition-all duration-300 group shadow-xl">
            <div className="space-y-6">
              
              {/* Card Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-14 h-14 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center text-blue-400 group-hover:scale-105 group-hover:border-blue-500/50 transition-all shadow-inner">
                    <Facebook className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      Official Facebook Page
                    </span>
                    <h3 className="font-display font-black text-xl text-white uppercase tracking-tight mt-1">
                      {BUSINESS_INFO.facebookHandle}
                    </h3>
                    <p className="text-xs text-zinc-400">Community &amp; Health Articles</p>
                  </div>
                </div>

                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-blue-400 hover:border-blue-500/40 transition-colors"
                  aria-label="Open Facebook Page in New Tab"
                  title="Open Facebook"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Description */}
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                Connect with our fitness community, read deep-dive exercise science guides, participate in discussions, and get timely announcements on new programs.
              </p>

              {/* Value Bullet Points */}
              <ul className="space-y-2.5 pt-1">
                <li className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Long-form Fitness, Diet &amp; Ergonomics Guides</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Interactive Q&amp;A and Community Health Threads</span>
                </li>
                <li className="flex items-center gap-2.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                  <span>Workshop Announcements &amp; Wellness Updates</span>
                </li>
              </ul>

              {/* Topic Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {['#EvidenceBased', '#NutritionTips', '#HealthyLifestyle', '#StrengthTraining', '#FitnessCommunity'].map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action CTA Button */}
            <div className="pt-6 mt-6 border-t border-zinc-800">
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
              >
                <Facebook className="w-4 h-4" />
                <span>Follow on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Direct Connect Banner */}
        <div className="mt-10 p-6 sm:p-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center lg:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-lime-400" />
              <span className="font-display font-black text-sm uppercase tracking-wider text-white">
                Direct Trainer Access &amp; Questions
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-xl">
              Have a specific fitness question or want a custom program? Chat with Coach Deepak directly on WhatsApp or drop a direct message on Instagram.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-lime-400 hover:bg-lime-300 text-black font-black uppercase text-xs tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-pink-400 hover:border-pink-500/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>DM on Instagram</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
