import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CheckCircle, 
  ArrowRight, 
  MessageCircle, 
  CreditCard, 
  Sparkles, 
  User, 
  Copy,
  Check
} from 'lucide-react';
import { ServiceItem, BlogPost, GalleryItem, PricingPlan } from '../types';
import { BUSINESS_INFO, PAYMENT_INFO } from '../data/trainiqData';

interface ModalsProps {
  selectedService: ServiceItem | null;
  onCloseService: () => void;
  selectedBlog: BlogPost | null;
  onCloseBlog: () => void;
  isVideoOpen: boolean;
  onCloseVideo: () => void;
  isPaymentOpen: boolean;
  onClosePayment: () => void;
  selectedPlan: PricingPlan | null;
  onClosePlan: () => void;
  lightboxItem: { item: GalleryItem; index: number } | null;
  onCloseLightbox: () => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const Modals: React.FC<ModalsProps> = ({
  selectedService,
  onCloseService,
  selectedBlog,
  onCloseBlog,
  isVideoOpen,
  onCloseVideo,
  isPaymentOpen,
  onClosePayment,
  lightboxItem,
  onCloseLightbox,
  onOpenBooking
}) => {
  const [copiedUpi, setCopiedUpi] = React.useState(false);

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(PAYMENT_INFO.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  return (
    <>
      {/* 1. SERVICE DETAILS MODAL */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseService}
              className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 my-8 max-h-[90vh] flex flex-col"
            >
              <div className="relative h-48 sm:h-60 w-full overflow-hidden shrink-0">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
                
                <button
                  onClick={onCloseService}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-zinc-950/80 text-zinc-300 hover:text-white border border-zinc-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded bg-lime-400/20 text-lime-400 border border-lime-400/30">
                    {selectedService.tag}
                  </span>
                  <h3 className="font-display font-black text-2xl uppercase tracking-tight text-white mt-1">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1">
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-lime-400 mb-2">
                    Overview
                  </h4>
                  <p className="text-zinc-300 text-sm leading-relaxed">
                    {selectedService.fullDesc}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-lime-400 mb-3">
                    What Is Included In This Program
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedService.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-lime-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs">
                  <span className="text-zinc-400 font-bold uppercase tracking-wider">Ideal For: </span>
                  <span className="text-zinc-200 font-semibold">{selectedService.idealFor}</span>
                </div>
              </div>

              <div className="p-6 bg-zinc-950 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <a
                  href={`https://api.whatsapp.com/send?phone=${BUSINESS_INFO.phoneClean}&text=Hello%20Trainiq%20Wellness%2C%20I%20want%20to%20know%20more%20about%20${encodeURIComponent(selectedService.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-zinc-900 border border-lime-400/30 text-lime-400 hover:bg-zinc-800 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire via WhatsApp</span>
                </a>

                <button
                  onClick={() => {
                    const title = selectedService.title;
                    onCloseService();
                    onOpenBooking(title);
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-lime-400 hover:bg-lime-300 text-black font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 2. BLOG ARTICLE DETAIL MODAL */}
      <AnimatePresence>
        {selectedBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseBlog}
              className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 my-8 max-h-[90vh] flex flex-col"
            >
              <div className="relative h-56 sm:h-72 w-full overflow-hidden shrink-0">
                <img
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent" />
                
                <button
                  onClick={onCloseBlog}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-zinc-950/80 text-zinc-300 hover:text-white border border-zinc-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6 right-6 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-lime-400">
                    <span className="px-2.5 py-0.5 rounded bg-lime-400/20 font-bold uppercase tracking-widest text-[10px]">{selectedBlog.category}</span>
                    <span>•</span>
                    <span className="text-zinc-300">{selectedBlog.readTime}</span>
                  </div>
                  <h3 className="font-display font-black text-xl sm:text-2xl uppercase tracking-tight text-white">
                    {selectedBlog.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6 overflow-y-auto flex-1 text-zinc-300 text-sm leading-relaxed">
                <div className="flex items-center gap-3 pb-4 border-b border-zinc-800 text-xs text-zinc-400">
                  <User className="w-4 h-4 text-lime-400" />
                  <span>Written by {selectedBlog.author}</span>
                  <span>•</span>
                  <span>{selectedBlog.date}</span>
                </div>

                <div className="space-y-4">
                  {selectedBlog.content.map((paragraph, pIdx) => (
                    <p key={pIdx} className="leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="p-5 rounded-xl bg-zinc-950 border border-lime-400/30 space-y-2">
                  <h4 className="font-display font-black uppercase text-white text-sm flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-lime-400" />
                    <span>Need Guidance with Your Routine?</span>
                  </h4>
                  <p className="text-xs text-zinc-300">
                    Stop wasting weeks on random routines. Get a customized program designed around your anatomy and goals.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        onCloseBlog();
                        onOpenBooking('Fitness Assessment & Consultation');
                      }}
                      className="px-4 py-2 rounded-lg bg-lime-400 text-black font-black uppercase tracking-wider text-xs cursor-pointer"
                    >
                      Book 1-on-1 Assessment
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-zinc-950 border-t border-zinc-800 flex justify-end">
                <button
                  onClick={onCloseBlog}
                  className="px-5 py-2 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. PAYMENT & UPI MODAL */}
      <AnimatePresence>
        {isPaymentOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClosePayment}
              className="fixed inset-0 bg-zinc-950/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 my-8 p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-zinc-800 text-lime-400 flex items-center justify-center">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-black text-lg uppercase tracking-tight text-white">
                      Direct UPI &amp; QR Payment
                    </h3>
                    <p className="text-xs text-zinc-400">Trainiq Wellness Verified Merchant</p>
                  </div>
                </div>

                <button
                  onClick={onClosePayment}
                  className="p-1.5 rounded-lg bg-zinc-950 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* QR Code Box */}
              <div className="bg-zinc-950 rounded-xl p-6 border border-zinc-800 text-center space-y-4">
                <div className="p-3 bg-white rounded-xl inline-block shadow-xl">
                  <img
                    src={PAYMENT_INFO.qrImage}
                    alt="Trainiq Wellness UPI QR Code"
                    className="w-48 h-48 object-contain mx-auto"
                  />
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Scan with any UPI App:</p>
                  <p className="text-[11px] text-zinc-400">Google Pay • PhonePe • Paytm • BHIM • Cred</p>
                </div>

                {/* Copy UPI ID */}
                <div className="flex items-center justify-between p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-xs">
                  <div className="text-left">
                    <p className="text-[10px] text-zinc-400 uppercase tracking-wider font-bold">UPI ID</p>
                    <p className="font-bold text-lime-400 font-mono">{PAYMENT_INFO.upiId}</p>
                  </div>
                  <button
                    onClick={handleCopyUpi}
                    className="px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold flex items-center gap-1 text-[11px] cursor-pointer"
                  >
                    {copiedUpi ? <Check className="w-3.5 h-3.5 text-lime-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedUpi ? 'Copied!' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Bank Details Summary */}
              <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 text-xs space-y-1.5 font-mono">
                <p className="font-bold font-sans text-white uppercase tracking-wider">Bank Account Details (NEFT / IMPS):</p>
                <p><span className="text-zinc-400 font-sans">Account Name:</span> {PAYMENT_INFO.accountHolder}</p>
                <p><span className="text-zinc-400 font-sans">Account No:</span> {PAYMENT_INFO.accountNumber}</p>
                <p><span className="text-zinc-400 font-sans">IFSC Code:</span> {PAYMENT_INFO.ifscCode}</p>
                <p><span className="text-zinc-400 font-sans">Bank:</span> {PAYMENT_INFO.bankName}</p>
              </div>

              <div className="pt-2">
                <a
                  href={`https://api.whatsapp.com/send?phone=${BUSINESS_INFO.phoneClean}&text=Hello%20Coach%20Deepak%2C%20I%20have%20completed%20the%20payment%20via%20UPI.%20Here%20is%20my%20screenshot%20to%20confirm%20enrollment.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-lg bg-lime-400 hover:bg-lime-300 text-black font-black uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-lg shadow-lime-400/20"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Share Payment Screenshot on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. VIDEO PLAYER MODAL */}
      <AnimatePresence>
        {isVideoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseVideo}
              className="fixed inset-0 bg-zinc-950/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-2xl z-10 aspect-video"
            >
              <button
                onClick={onCloseVideo}
                className="absolute top-3 right-3 z-20 p-2 rounded-lg bg-zinc-950/90 text-white hover:bg-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <iframe
                src={BUSINESS_INFO.featuredVideoUrl}
                title="Trainiq Wellness Video"
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. GALLERY LIGHTBOX */}
      <AnimatePresence>
        {lightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseLightbox}
              className="fixed inset-0 bg-zinc-950/95 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-4xl w-full max-h-[85vh] z-10 flex flex-col items-center"
            >
              <button
                onClick={onCloseLightbox}
                className="absolute -top-12 right-0 p-2 text-zinc-400 hover:text-white rounded-lg bg-zinc-900 border border-zinc-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative rounded-xl overflow-hidden border border-zinc-800 max-h-[70vh] flex items-center justify-center bg-black">
                <img
                  src={lightboxItem.item.image}
                  alt={lightboxItem.item.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="mt-4 text-center space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-lime-400">
                  {lightboxItem.item.category}
                </span>
                <h4 className="font-display font-black uppercase text-white text-base">
                  {lightboxItem.item.title}
                </h4>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
