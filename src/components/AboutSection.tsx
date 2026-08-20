import React from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  Target, 
  HeartHandshake, 
  BrainCircuit, 
  CheckCircle, 
  FileCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

interface AboutSectionProps {
  onOpenBooking: () => void;
  onOpenAssessment: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking, onOpenAssessment }) => {
  const pillars = [
    {
      icon: BrainCircuit,
      title: 'ACSM Scientific Framework',
      desc: 'Programs designed strictly according to American College of Sports Medicine (ACSM) standards—evidence-based, safe, and progressive.'
    },
    {
      icon: Target,
      title: 'Zero Generic Templates',
      desc: 'Every client receives a custom split matching their bone structure, movement limitations, equipment, and weekly time budget.'
    },
    {
      icon: HeartHandshake,
      title: 'Support Without the Ego',
      desc: 'Approachable, encouraging mentorship. Get exercise form video critiques without judgment, keeping you confident in the gym.'
    },
    {
      icon: FileCheck,
      title: 'Affordable High-Tier Quality',
      desc: 'Professional fitness guidance made accessible to every working professional, student, and homemaker across India.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">
              The Coach Behind Trainiq
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Built on Real <span className="text-lime-400">Science</span>, Not Gym Myths
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Trainiq Wellness was founded with a straightforward mission: To bring authentic, high-quality personalized fitness programming to everyone—without charging the exorbitant rates of commercial gym personal trainers.
          </p>
        </div>

        {/* Coach Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Coach Photo & Credential Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 p-2 shadow-2xl">
              <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-zinc-950">
                <img
                  src={BUSINESS_INFO.profileImage}
                  alt="Deepak Vishwakarma Coach Alpha"
                  className="w-full h-full object-cover object-center filter brightness-95 contrast-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/95 p-4 rounded-lg border border-zinc-800 space-y-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display font-bold text-white text-base">Deepak Vishwakarma</h3>
                    <span className="text-[10px] font-black uppercase tracking-wider text-lime-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">ACSM Certified</span>
                  </div>
                  <p className="text-xs text-zinc-400">Founder &amp; Head Coach | Coach Alpha</p>
                  <p className="text-[11px] text-lime-400 pt-1">📍 Mumbai, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Coach Story & Philosophy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
              <h3 className="font-display text-2xl font-black text-white uppercase tracking-tight">
                Why Most People Fail in the Gym (And How We Fix It)
              </h3>
              <p>
                Most people walk into a gym with positive energy, but without a clear blueprint. They try random machine circuits, imitate influencers on social media, or pay hefty personal training fees only to have a trainer count reps while scrolling on their phone.
              </p>
              <p>
                At <span className="text-white font-bold">Trainiq Wellness</span>, we eliminate the guesswork. As an <span className="text-lime-400 font-bold">ACSM Certified Fitness Professional</span>, I develop structured, periodized workout regimens customized specifically for your physical anatomy, injury history, and schedule.
              </p>
              <p>
                Whether your goal is fat loss, lean muscle hypertrophy, building core strength, or managing chronic conditions like <span className="text-zinc-200 font-semibold">PCOS or Type-2 Diabetes</span>, you get actionable guidance and weekly progress accountability at every stage of your journey.
              </p>
            </div>

            {/* Credential Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-zinc-900 border border-zinc-850 hover:border-lime-400/30 transition-colors">
                <CheckCircle className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">ACSM Certified Standards</h4>
                  <p className="text-[11px] text-zinc-400">American College of Sports Medicine accredited programming.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-zinc-900 border border-zinc-850 hover:border-lime-400/30 transition-colors">
                <CheckCircle className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Special Populations</h4>
                  <p className="text-[11px] text-zinc-400">Safe tailored exercise routines for PCOS, diabetes &amp; rehab.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-zinc-900 border border-zinc-850 hover:border-lime-400/30 transition-colors">
                <CheckCircle className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Form Video Reviews</h4>
                  <p className="text-[11px] text-zinc-400">Send WhatsApp video clips to refine technique &amp; prevent injuries.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-zinc-900 border border-zinc-850 hover:border-lime-400/30 transition-colors">
                <CheckCircle className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Direct Coach Access</h4>
                  <p className="text-[11px] text-zinc-400">No automated bots. Direct 1-on-1 coach communication.</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 bg-lime-400 text-black font-black text-xs uppercase tracking-widest hover:bg-white transition-all shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={onOpenAssessment}
                className="px-6 py-3.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-bold uppercase text-xs tracking-widest transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-lime-400" />
                <span>Take Fitness Quiz</span>
              </button>
            </div>

          </div>

        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-lime-400/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-lime-400/10 border border-lime-400/20 flex items-center justify-center text-lime-400 mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-2 group-hover:text-lime-400 transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
