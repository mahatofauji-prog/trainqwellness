import React from 'react';
import { motion } from 'motion/react';
import { 
  CheckCircle, 
  ArrowRight, 
  MessageCircle, 
  Eye, 
  Layers
} from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '../data/trainiqData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenBookingForService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  onSelectService, 
  onOpenBookingForService 
}) => {
  return (
    <section id="services" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-lime-400/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Structured Offerings</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Targeted <span className="text-lime-400">Fitness Solutions</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Tailored programs crafted with biomechanical precision to take you from confusing guesswork to consistent, visible results.
          </p>
        </div>

        {/* 4 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => {
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden hover:border-lime-400/50 transition-all duration-300 shadow-xl group flex flex-col justify-between"
              >
                {/* Image Header */}
                <div className="relative h-56 w-full overflow-hidden bg-zinc-950">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                  
                  {/* Tag Pill */}
                  <div className="absolute top-4 left-4 bg-zinc-950/90 backdrop-blur-md px-3 py-1 rounded text-[10px] uppercase font-bold tracking-widest text-lime-400 border border-zinc-800">
                    {service.tag}
                  </div>

                  <button
                    onClick={() => onSelectService(service)}
                    className="absolute top-4 right-4 p-2 rounded bg-zinc-950/90 backdrop-blur-md text-zinc-300 hover:text-lime-400 hover:bg-zinc-900 border border-zinc-800 transition-colors cursor-pointer"
                    title="View Full Service Details"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="font-display font-black text-xl uppercase tracking-tight text-white drop-shadow-md">
                      {service.title}
                    </h3>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {service.shortDesc}
                    </p>

                    <div className="space-y-2 border-t border-zinc-850 pt-4">
                      <h4 className="text-[11px] font-bold uppercase tracking-wider text-lime-400">
                        What’s Included:
                      </h4>
                      <ul className="space-y-1.5">
                        {service.features.slice(0, 3).map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-2 text-xs text-zinc-300">
                            <CheckCircle className="w-3.5 h-3.5 text-lime-400 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-zinc-950 rounded-lg p-3 border border-zinc-800 text-xs">
                      <span className="text-zinc-400 font-medium">Best for: </span>
                      <span className="text-zinc-200">{service.idealFor}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-zinc-850 flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => onOpenBookingForService(service.title)}
                      className="flex-1 py-3 px-4 bg-lime-400 hover:bg-white text-black font-black uppercase text-xs tracking-widest flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Book Service</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <a
                      href={`https://api.whatsapp.com/send?phone=${BUSINESS_INFO.phoneClean}&text=Hello%20Trainiq%20Wellness%2C%20I%20am%20interested%20in%20learning%20more%20about%20${encodeURIComponent(service.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-zinc-950 hover:bg-emerald-950/60 border border-zinc-800 hover:border-emerald-700/60 text-emerald-400 transition-colors flex items-center justify-center"
                      title="Enquire on WhatsApp"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>

                    <button
                      onClick={() => onSelectService(service)}
                      className="py-3 px-3.5 bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Details
                    </button>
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
