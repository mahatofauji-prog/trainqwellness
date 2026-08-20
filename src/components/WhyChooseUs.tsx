import React from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  Sparkles, 
  DollarSign, 
  ShieldCheck, 
  Clock, 
  Activity,
  ArrowRight
} from 'lucide-react';
import { COMPARISON_POINTS } from '../data/trainiqData';

interface WhyChooseUsProps {
  onOpenAssessment: () => void;
  onOpenBooking: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ onOpenAssessment, onOpenBooking }) => {
  const highlights = [
    {
      icon: DollarSign,
      title: '85% Cost Savings',
      desc: 'Get the exact same elite programming & video form analysis of a personal trainer without paying ₹15,000–₹25,000 every month.'
    },
    {
      icon: ShieldCheck,
      title: 'ACSM Certified Quality',
      desc: 'Structured by an ACSM certified coach with biomechanical awareness, minimizing injury risk while maximizing muscle growth.'
    },
    {
      icon: Clock,
      title: 'Train on Your Schedule',
      desc: 'No waiting around for trainer schedules. Workout at 6 AM or 9 PM at your own pace with full clarity on every set and rep.'
    },
    {
      icon: Activity,
      title: 'Special Populations Ready',
      desc: 'Clinically informed adaptation for PCOS, Type 2 diabetes, desk-job postural issues, and joint rehabilitation.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-20 md:py-28 bg-zinc-950 border-b border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">The Trainiq Difference</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Why Trainiq <span className="text-lime-400">Outperforms</span> Old-School Gym PT
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            See how our scientific, hybrid personalized approach delivers superior results and consistency at a fraction of the traditional cost.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {highlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-lime-400/50 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-lime-400/10 border border-lime-400/20 text-lime-400 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-2 group-hover:text-lime-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-zinc-400 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* In-Depth Comparison Table */}
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden shadow-2xl">
          <div className="p-6 sm:p-8 bg-zinc-950 border-b border-zinc-800">
            <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-white text-center">
              Direct Comparison: Which Model Fits You Best?
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm text-center mt-1">
              Comparing Trainiq Wellness vs. Generic Online Workout Templates vs. Standard Commercial Gym Personal Trainers
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950/80">
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-zinc-400 w-1/3">
                    Feature &amp; Benefit
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-lime-400 bg-lime-950/20 border-x border-lime-400/30 w-1/3">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                      <span>Trainiq Wellness</span>
                    </div>
                  </th>
                  <th className="p-4 sm:p-5 text-xs font-bold uppercase tracking-wider text-zinc-400 w-1/3">
                    Commercial Gym Personal Trainer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-850 text-xs sm:text-sm">
                {COMPARISON_POINTS.map((pt, idx) => (
                  <tr key={idx} className="hover:bg-zinc-850/50 transition-colors">
                    <td className="p-4 sm:p-5 font-medium text-zinc-200">
                      {pt.feature}
                    </td>
                    <td className="p-4 sm:p-5 text-lime-300 font-semibold bg-lime-950/10 border-x border-lime-400/20">
                      <div className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                        <span>{pt.trainiq}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-zinc-400">
                      <div className="flex items-start gap-2">
                        <span className="text-zinc-500 shrink-0 mt-0.5">•</span>
                        <span>{pt.trainer}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 bg-zinc-950 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-300 text-center sm:text-left">
              Ready to get a customized routine crafted for your unique body and schedule?
            </p>
            <button
              onClick={onOpenAssessment}
              className="px-6 py-3 bg-lime-400 hover:bg-white text-black font-black uppercase text-xs tracking-widest flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>Get Started with Assessment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
