import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VideoIntroSection } from './components/VideoIntroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PricingSection } from './components/PricingSection';
import { InteractiveAssessment } from './components/InteractiveAssessment';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BlogSection } from './components/BlogSection';
import { SocialFollowSection } from './components/SocialFollowSection';
import { AppointmentSection } from './components/AppointmentSection';
import { LocationContactSection } from './components/LocationContactSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { Modals } from './components/Modals';
import { ServiceItem, BlogPost, GalleryItem, PricingPlan, BookingFormData, InquiryFormData } from './types';

export default function App() {
  // Modal states
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [lightboxItem, setLightboxItem] = useState<{ item: GalleryItem; index: number } | null>(null);
  const [preselectedBookingService, setPreselectedBookingService] = useState<string>('Fitness Assessment & Consultation');

  // Navigation helpers
  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedBookingService(serviceName);
    }
    handleScrollToSection('book-appointment');
  };

  const handleOpenAssessment = () => {
    handleScrollToSection('fitness-assessment-tool');
  };

  const handleSelectRecommendedPlan = (planTitle: string) => {
    setPreselectedBookingService(planTitle);
    handleScrollToSection('pricing');
  };

  const handleBookingSuccess = (data: BookingFormData) => {
    console.log('New consultation booking:', data);
  };

  const handleInquirySubmitted = (data: InquiryFormData) => {
    console.log('New general inquiry:', data);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-lime-400 selection:text-black">
      {/* Navigation Header */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenAssessment={handleOpenAssessment}
        onOpenPayment={() => setIsPaymentOpen(true)}
      />

      {/* Main Content Flow */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenAssessment={handleOpenAssessment}
          onOpenVideo={() => {
            const videoEl = document.getElementById('intro-video');
            if (videoEl) {
              videoEl.scrollIntoView({ behavior: 'smooth' });
            } else {
              setIsVideoOpen(true);
            }
          }}
        />

        {/* 1.5. Featured YouTube Video Presentation Section */}
        <VideoIntroSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenAssessment={handleOpenAssessment}
        />

        {/* 2. About Coach & Scientific Philosophy */}
        <AboutSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenAssessment={handleOpenAssessment}
        />

        {/* 3. Structured Services */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onOpenBookingForService={(serviceName) => handleOpenBooking(serviceName)}
        />

        {/* 4. Why Choose Trainiq (Value & Comparison) */}
        <WhyChooseUs
          onOpenAssessment={handleOpenAssessment}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* 5. Pricing & Enrollment Plans */}
        <PricingSection
          onSelectPlan={(plan) => {
            setSelectedPlan(plan);
            handleOpenBooking(plan.title);
          }}
          onOpenPayment={() => setIsPaymentOpen(true)}
        />

        {/* 6. Interactive Fitness Assessment Quiz & Calculator */}
        <InteractiveAssessment
          onSelectRecommendedPlan={handleSelectRecommendedPlan}
        />

        {/* 7. Client Transformations & Training Action Gallery */}
        <GallerySection
          onOpenLightbox={(item, index) => setLightboxItem({ item, index })}
        />

        {/* 8. Verified Client Reviews & Testimonials */}
        <TestimonialsSection />

        {/* 9. Articles & Fitness Knowledge */}
        <BlogSection
          onReadPost={(post) => setSelectedBlog(post)}
        />

        {/* 10. Official Social Media Profiles & Community (Instagram & Facebook) */}
        <SocialFollowSection />

        {/* 11. Direct Consultation Booking */}
        <AppointmentSection
          onBookingSuccess={handleBookingSuccess}
          preselectedService={preselectedBookingService}
        />

        {/* 12. Location, Map & Contact Form */}
        <LocationContactSection
          onInquirySubmitted={handleInquirySubmitted}
        />

        {/* 13. Frequently Asked Questions */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenAssessment={handleOpenAssessment}
      />

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingActions
        onOpenBooking={() => handleOpenBooking()}
        onOpenAssessment={handleOpenAssessment}
      />

      {/* All Overlay Modals */}
      <Modals
        selectedService={selectedService}
        onCloseService={() => setSelectedService(null)}
        selectedBlog={selectedBlog}
        onCloseBlog={() => setSelectedBlog(null)}
        isVideoOpen={isVideoOpen}
        onCloseVideo={() => setIsVideoOpen(false)}
        isPaymentOpen={isPaymentOpen}
        onClosePayment={() => setIsPaymentOpen(false)}
        selectedPlan={selectedPlan}
        onClosePlan={() => setSelectedPlan(null)}
        lightboxItem={lightboxItem}
        onCloseLightbox={() => setLightboxItem(null)}
        onOpenBooking={(serviceName) => handleOpenBooking(serviceName)}
      />
    </div>
  );
}
