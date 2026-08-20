import React from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  ArrowRight, 
  CreditCard, 
  MessageCircle, 
  Tag
} from 'lucide-react';
import { PRICING_PLANS, BUSINESS_INFO } from '../data/trainiqData';
import { PricingPlan } from '../types';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
  onOpenPayment: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ 
  onSelectPlan, 
  onOpenPayment 
}) => {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-zinc-950 border-b border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Transparent Pricing</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Simple, Honest &amp; <span className="text-lime-400">Affordable Plans</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            No hidden gym membership lock-ins or overpriced recurring retainers. Choose the exact level of structure and coaching support you need.
          </p>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-12">
          {PRICING_PLANS.map((plan, idx) => {
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  plan.isPopular
                    ? 'bg-zinc-900 border-2 border-lime-400 shadow-2xl shadow-lime-400/10 scale-[1.02] md:-translate-y-2'
                    : 'bg-zinc-900/90 border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {/* Popular Pill */}
                {plan.badge && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded text-[10px] font-black uppercase tracking-widest shadow-md ${
                    plan.isPopular
                      ? 'bg-lime-400 text-black shadow-lime-400/20'
                      : 'bg-zinc-800 text-lime-400 border border-zinc-700'
                  }`}>
                    {plan.badge}
                  </div>
                )}

                {/* Card Top */}
                <div className="space-y-4">
                  <h3 className="font-display font-black text-xl uppercase tracking-tight text-white">
                    {plan.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed min-h-[36px]">
                    {plan.description}
                  </p>

                  {/* Price Tag */}
                  <div className="pt-2 pb-4 border-b border-zinc-800">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-display font-black text-white">
                        {plan.price}
                      </span>
                      <span className="text-sm line-through text-zinc-500 font-medium">
                        {plan.originalPrice}
                      </span>
                      <span className="text-xs text-zinc-400">
                        / {plan.billingPeriod}
                      </span>
                    </div>
                  </div>

                  {/* Feature List */}
                  <div className="space-y-2.5 pt-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-lime-400">
                      Features Included:
                    </p>
                    <ul className="space-y-2">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                          <Check className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-8 space-y-3">
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className={`w-full py-3.5 px-4 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                      plan.isPopular
                        ? 'bg-lime-400 hover:bg-white text-black'
                        : 'bg-zinc-950 hover:bg-zinc-800 border border-zinc-700 text-white'
                    }`}
                  >
                    <span>{plan.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`https://api.whatsapp.com/send?phone=${BUSINESS_INFO.phoneClean}&text=Hello%20Trainiq%20Wellness%2C%20I%20want%20to%20enroll%20in%20the%20${encodeURIComponent(plan.title)}%20(${plan.price}).`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 bg-transparent hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-emerald-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Quick Payment Banner */}
        <div className="rounded-2xl p-6 sm:p-8 bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-lg bg-lime-400/10 border border-lime-400/20 text-lime-400 flex items-center justify-center shrink-0">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-black text-base sm:text-lg uppercase tracking-tight text-white">
                Instant UPI &amp; Direct QR Code Payments Available
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm">
                Pay seamlessly via Google Pay, PhonePe, Paytm, BHIM, or Net Banking with verified instant receipt.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenPayment}
              className="px-6 py-3.5 bg-lime-400 hover:bg-white text-black font-black uppercase text-xs tracking-widest flex items-center gap-2 shadow-md transition-all cursor-pointer"
            >
              <CreditCard className="w-4 h-4" />
              <span>View Payment QR</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
