import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Instagram, 
  Facebook, 
  Award, 
  ArrowUp
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAssessment: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenAssessment }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-400 text-xs">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 p-1 flex items-center justify-center">
                <img
                  src={BUSINESS_INFO.logo}
                  alt="Trainiq Wellness Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-display font-black text-xl tracking-tight uppercase text-white">
                  TRAINIQ <span className="text-lime-400">WELLNESS</span>
                </span>
                <p className="text-[10px] text-lime-400 font-mono tracking-wider">
                  {BUSINESS_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              Evidence-based, personalized fitness programming and online coaching founded by <strong className="text-white">Deepak Vishwakarma</strong>, ACSM Certified Fitness Professional.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] font-bold uppercase tracking-wider text-lime-400">
                <Award className="w-3.5 h-3.5" />
                ACSM Certified Professional
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <p className="font-display font-black text-xs text-white uppercase tracking-wider">
              Navigation
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-lime-400 transition-colors">About Coach</a>
              </li>
              <li>
                <a href="#services" className="hover:text-lime-400 transition-colors">Our Services</a>
              </li>
              <li>
                <a href="#why-choose-us" className="hover:text-lime-400 transition-colors">Why Trainiq</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-lime-400 transition-colors">Pricing &amp; Plans</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-lime-400 transition-colors">Client Gallery</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-lime-400 transition-colors">Client Reviews</a>
              </li>
              <li>
                <a href="#articles" className="hover:text-lime-400 transition-colors">Fitness Guides</a>
              </li>
              <li>
                <a href="#social-community" className="hover:text-lime-400 transition-colors">Social Community</a>
              </li>
            </ul>
          </div>

          {/* Programs & Tools */}
          <div className="lg:col-span-3 space-y-3">
            <p className="font-display font-black text-xs text-white uppercase tracking-wider">
              Programs &amp; Tools
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={onOpenAssessment} 
                  className="hover:text-lime-400 text-left transition-colors cursor-pointer"
                >
                  Fitness Assessment Quiz
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenBooking} 
                  className="hover:text-lime-400 text-left transition-colors cursor-pointer"
                >
                  Book 1-on-1 Consultation
                </button>
              </li>
              <li>
                <a href="#services" className="hover:text-lime-400 transition-colors">
                  Personalized Workout Splits
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-lime-400 transition-colors">
                  PCOS &amp; Hormonal Health Routine
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-lime-400 transition-colors">
                  FAQs &amp; Help
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours & Social */}
          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-2">
              <p className="font-display font-black text-xs text-white uppercase tracking-wider">
                Contact &amp; Location
              </p>
              <div className="space-y-2 text-xs">
                <p className="flex items-center gap-2 text-zinc-300">
                  <MapPin className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  <span>Mumbai, Maharashtra, India</span>
                </p>
                <p className="flex items-center gap-2 text-zinc-300">
                  <Phone className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="hover:text-white font-mono">{BUSINESS_INFO.phone}</a>
                </p>
                <p className="flex items-center gap-2 text-zinc-300">
                  <Mail className="w-3.5 h-3.5 text-lime-400 shrink-0" />
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white break-all font-mono text-[11px]">{BUSINESS_INFO.email}</a>
                </p>
                <p className="text-[11px] text-zinc-500 font-mono">
                  Mon - Fri: 07:00 AM - 07:00 PM (IST)
                </p>
              </div>
            </div>

            {/* Social Media Profiles */}
            <div className="pt-2 border-t border-zinc-900 space-y-2">
              <p className="font-display font-black text-[11px] text-white uppercase tracking-wider">
                Follow Us on Social
              </p>
              <div className="flex flex-col gap-1.5">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-pink-400 hover:border-pink-500/40 hover:bg-zinc-850 transition-all text-xs group"
                >
                  <Instagram className="w-4 h-4 text-pink-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col">
                    <span className="font-bold leading-tight">Instagram</span>
                    <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400 font-mono">@trainiqwellness</span>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-blue-400 hover:border-blue-500/40 hover:bg-zinc-850 transition-all text-xs group"
                >
                  <Facebook className="w-4 h-4 text-blue-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col">
                    <span className="font-bold leading-tight">Facebook</span>
                    <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400 font-mono">Trainiq Wellness</span>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-emerald-400 hover:border-emerald-500/40 hover:bg-zinc-850 transition-all text-xs group"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col">
                    <span className="font-bold leading-tight">WhatsApp</span>
                    <span className="text-[10px] text-zinc-500 group-hover:text-zinc-400 font-mono">+91 9113888596</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Medical & Coaching Disclaimer */}
        <div className="mt-12 pt-6 border-t border-zinc-900 text-[11px] text-zinc-500 leading-relaxed">
          <p>
            <strong>Health Disclaimer:</strong> Trainiq Wellness training plans, assessments, and coaching guides are developed according to American College of Sports Medicine (ACSM) standards for fitness education and exercise execution. They do not constitute clinical medical diagnoses. Always consult your physician or healthcare practitioner before commencing any rigorous physical exertion or major dietary alterations if you have existing medical conditions.
          </p>
        </div>

        {/* Copyright & Scroll to Top */}
        <div className="mt-6 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} Trainiq Wellness. All rights reserved. Founded by Deepak Vishwakarma (ACSM).</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-lime-400 hover:text-lime-300 font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
