import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  ExternalLink,
  Instagram,
  Facebook,
  Share2,
  Check
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';
import { InquiryFormData } from '../types';

interface LocationContactProps {
  onInquirySubmitted: (data: InquiryFormData) => void;
}

export const LocationContactSection: React.FC<LocationContactProps> = ({ 
  onInquirySubmitted 
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Personalized Workout Plan');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    const data: InquiryFormData = {
      name,
      email,
      phone,
      fitnessGoal: goal,
      message
    };
    onInquirySubmitted(data);
    setSubmitted(true);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Direct Inquiries &amp; Location</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Get in Touch with <span className="text-lime-400">Trainiq Wellness</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            Have questions about workout plans, online coaching, or special population programs? Reach out directly to Coach Deepak.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Details & Map Card */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Contact Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Phone */}
              <a
                href={`tel:${BUSINESS_INFO.phoneClean}`}
                className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-lime-400/50 transition-all group block"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 text-lime-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Direct Phone</p>
                <p className="font-display font-black text-white text-sm mt-0.5 group-hover:text-lime-400">
                  {BUSINESS_INFO.phone}
                </p>
              </a>

              {/* WhatsApp */}
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-lime-400/50 transition-all group block"
              >
                <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 text-lime-400 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">WhatsApp Support</p>
                <p className="font-display font-black text-lime-400 text-sm mt-0.5">
                  +91 9113888596
                </p>
              </a>

              {/* Email */}
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-lime-400/50 transition-all group block sm:col-span-2"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 text-lime-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Official Email</p>
                    <p className="font-display font-black text-white text-sm sm:text-base group-hover:text-lime-400">
                      {BUSINESS_INFO.email}
                    </p>
                  </div>
                </div>
              </a>

            </div>

            {/* Google Map & Location Visual */}
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden shadow-xl">
              <div className="p-4 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white">
                  <MapPin className="w-4 h-4 text-lime-400" />
                  <span>Serving Mumbai &amp; Globally Online</span>
                </div>
                <span className="text-[10px] font-mono text-lime-400 bg-lime-400/10 px-2 py-0.5 rounded border border-lime-400/20">
                  MAHARASHTRA, INDIA
                </span>
              </div>

              {/* Interactive OpenStreetMap / Mumbai Map View */}
              <div className="relative h-56 w-full bg-zinc-950">
                <iframe
                  title="Trainiq Wellness Location - Mumbai"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823577!2d72.74109995709657!3d19.08219783958221!2m3!1f0!2f0!3f0!3m2!1i1024!2i786!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                  className="w-full h-full border-0 filter invert contrast-125 opacity-80"
                  allowFullScreen={false}
                  loading="lazy"
                />
                
                <div className="absolute bottom-3 left-3 right-3 bg-zinc-950/95 backdrop-blur-md p-3 rounded-lg border border-zinc-800 flex items-center justify-between text-xs">
                  <div>
                    <p className="font-black uppercase tracking-tight text-white">Trainiq Wellness Headquarters</p>
                    <p className="text-zinc-400 text-[11px] font-mono">Mumbai, Maharashtra, India</p>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Mumbai,Maharashtra,India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded bg-lime-400 text-black hover:bg-lime-300 font-black uppercase text-[10px] tracking-wider flex items-center gap-1"
                  >
                    <span>Open Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-black uppercase tracking-tight text-white text-xs">Official Social Channels</p>
                  <p className="text-[11px] text-zinc-400">Follow for daily exercise cues &amp; coaching updates</p>
                </div>
                <button
                  onClick={handleCopyLink}
                  className="px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 hover:text-white transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider cursor-pointer"
                  title="Share Trainiq Wellness Link"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-lime-400" /> : <Share2 className="w-3.5 h-3.5 text-zinc-400" />}
                  <span>{copied ? 'Copied' : 'Share'}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 hover:border-pink-500/40 text-zinc-200 hover:text-pink-400 transition-all text-xs group"
                >
                  <Instagram className="w-4 h-4 text-pink-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-bold leading-tight truncate">Instagram</span>
                    <span className="text-[10px] text-zinc-500 font-mono truncate">@trainiqwellness</span>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-zinc-950 hover:bg-zinc-850 border border-zinc-800 hover:border-blue-500/40 text-zinc-200 hover:text-blue-400 transition-all text-xs group"
                >
                  <Facebook className="w-4 h-4 text-blue-400 shrink-0 group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col min-w-0">
                    <span className="font-bold leading-tight truncate">Facebook</span>
                    <span className="text-[10px] text-zinc-500 font-mono truncate">Trainiq Wellness</span>
                  </div>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Message Form */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-10 shadow-2xl">
              
              {submitted ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-lime-400/10 text-lime-400 flex items-center justify-center mx-auto border border-lime-400/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-zinc-300 text-xs sm:text-sm max-w-md mx-auto">
                    Thank you for reaching out, <strong className="text-white">{name}</strong>. Coach Deepak will review your inquiry and get back to you via WhatsApp or Email within 2 to 4 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display font-black text-lg uppercase tracking-tight text-white">
                      Send a Message to Coach Deepak
                    </h3>
                    <p className="text-xs text-zinc-400 mt-1">
                      Fill out this quick form and we will get back to you with guidance.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Priya Desai"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="yourname@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                      What are you looking to achieve?
                    </label>
                    <select
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                    >
                      <option value="Personalized Workout Plan">Custom Workout Plan &amp; Exercise Selection</option>
                      <option value="1-on-1 Fitness Assessment">Fitness Assessment &amp; Consultation</option>
                      <option value="Full Coaching & Support">Weekly Coaching &amp; Form Video Support</option>
                      <option value="PCOS / Diabetes Special Program">Special Population Program (PCOS, Diabetes, Rehab)</option>
                      <option value="General Question">General Question / Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
                      Message / Questions *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell Coach Deepak about your current fitness level, past workouts, and any specific questions you have..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-lg bg-lime-400 hover:bg-lime-300 text-black font-black uppercase tracking-wider text-xs sm:text-sm shadow-lg shadow-lime-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-black" />
                    <span>Send Message to Trainiq</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
