import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  CheckCircle2, 
  MessageCircle, 
  Send,
  ShieldCheck
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';
import { BookingFormData } from '../types';

interface AppointmentSectionProps {
  onBookingSuccess: (data: BookingFormData) => void;
  preselectedService?: string;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({ 
  onBookingSuccess, 
  preselectedService 
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(() => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [service, setService] = useState(preselectedService || 'Fitness Assessment & Consultation');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const availableSlots = [
    '07:30 AM', '09:00 AM', '10:30 AM', '12:00 PM',
    '02:30 PM', '04:00 PM', '05:30 PM', '06:30 PM'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date || !timeSlot) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const bookingData: BookingFormData = {
        name,
        email,
        phone,
        date,
        timeSlot,
        service,
        notes
      };
      onBookingSuccess(bookingData);
    }, 600);
  };

  const handleSendToWhatsApp = () => {
    const text = `Hello Coach Deepak! I would like to confirm my consultation booking:%0A%0A👤 *Name:* ${encodeURIComponent(name)}%0A📞 *Phone:* ${encodeURIComponent(phone)}%0A📧 *Email:* ${encodeURIComponent(email)}%0A🗓️ *Date:* ${date}%0A⏰ *Time Slot:* ${timeSlot}%0A🏋️ *Service:* ${encodeURIComponent(service)}%0A📝 *Notes:* ${encodeURIComponent(notes || 'N/A')}`;
    window.open(`https://api.whatsapp.com/send?phone=${BUSINESS_INFO.phoneClean}&text=${text}`, '_blank');
  };

  return (
    <section id="book-appointment" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Business Hours & Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit">
              <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Schedule 1-on-1 Consultation</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
              Book Your Fitness <span className="text-lime-400">Assessment</span>
            </h2>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Lock in your personalized consultation with Coach Deepak Vishwakarma (ACSM Certified). We will evaluate your movement, goals, and training background to craft your blueprint.
            </p>

            {/* Operating Hours Card */}
            <div className="rounded-xl bg-zinc-900 border border-zinc-800 p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-white">
                <Clock className="w-4 h-4 text-lime-400" />
                <span>Coach Operating Hours (IST)</span>
              </div>

              <div className="space-y-2.5 text-xs font-mono">
                {BUSINESS_INFO.hours.map((h, idx) => (
                  <div key={idx} className="flex items-center justify-between pb-2 border-b border-zinc-800 last:border-0 last:pb-0">
                    <span className="text-zinc-400">{h.days}</span>
                    <span className="font-bold text-lime-400">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 text-[11px] text-zinc-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                <span>Inquiries answered within 2 hours</span>
              </div>
            </div>

            {/* Direct Connect Options */}
            <div className="space-y-3 pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Prefer direct messaging?
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phoneClean}`}
                  className="flex-1 p-3 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-lime-400/40 text-zinc-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-lime-400" />
                  <span>+91 9113888596</span>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 p-3 rounded-lg bg-zinc-900 border border-lime-400/40 text-lime-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-lime-400" />
                  <span>Instant WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-10 shadow-2xl relative">
              
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-lime-400/10 text-lime-400 flex items-center justify-center mx-auto border border-lime-400/30">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>

                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white">
                    Consultation Request Received!
                  </h3>

                  <p className="text-zinc-300 text-sm max-w-md mx-auto">
                    Thank you <strong className="text-white">{name}</strong>. Your session request for <strong className="text-lime-400">{date} at {timeSlot}</strong> has been registered.
                  </p>

                  <div className="bg-zinc-950 rounded-lg p-4 max-w-md mx-auto text-left text-xs space-y-1.5 border border-zinc-800 font-mono">
                    <p><span className="text-zinc-500">Service:</span> <strong className="text-white">{service}</strong></p>
                    <p><span className="text-zinc-500">Phone:</span> <strong className="text-white">{phone}</strong></p>
                    <p><span className="text-zinc-500">Email:</span> <strong className="text-white">{email}</strong></p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <button
                      onClick={handleSendToWhatsApp}
                      className="px-6 py-3 rounded-lg bg-lime-400 hover:bg-lime-300 text-black font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-lime-400/20 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm Faster via WhatsApp</span>
                    </button>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-5 py-3 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Book Another Session
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display font-black text-lg uppercase tracking-tight text-white pb-3 border-b border-zinc-800">
                    Select Date, Slot &amp; Details
                  </h3>

                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                      Program / Consultation Type *
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                      required
                    >
                      <option value="Fitness Assessment & Consultation">1. Fitness Assessment &amp; Consultation (₹499)</option>
                      <option value="Personalized Training Plan">2. Personalized Training Plan (₹1,499)</option>
                      <option value="Coaching & Progress Support">3. Coaching &amp; Progress Support (₹2,999/mo)</option>
                      <option value="Special Population Programs (PCOS, Diabetes)">4. Special Population Programs (PCOS, Diabetes)</option>
                    </select>
                  </div>

                  {/* Date & Time Slot Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                        Preferred Date *
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                        Preferred Time Slot (IST) *
                      </label>
                      <select
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                        required
                      >
                        {availableSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Personal Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                        Your Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                        <input
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                        Phone / WhatsApp Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                        <input
                          type="tel"
                          required
                          placeholder="e.g. +91 98765 43210"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-500" />
                      <input
                        type="email"
                        required
                        placeholder="e.g. yourname@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                      Specific Goals, Past Injuries or Medical Conditions (Optional)
                    </label>
                    <textarea
                      rows={3}
                      placeholder="e.g. Looking to lose 8kg, have lower back tightness, have access to basic home dumbbells..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-xs sm:text-sm focus:border-lime-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-lg bg-lime-400 hover:bg-lime-300 text-black font-black uppercase tracking-wider text-sm shadow-lg shadow-lime-400/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Reserving Slot...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-black" />
                        <span>Confirm Appointment Request</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-zinc-400 flex items-center justify-center gap-1.5 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-lime-400" />
                    <span>Your personal and medical information is kept 100% confidential.</span>
                  </p>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
