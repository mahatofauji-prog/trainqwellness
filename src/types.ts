export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  features: string[];
  idealFor: string;
  tag: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  badge?: string;
  originalPrice: string;
  price: string;
  billingPeriod: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  actionText: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role?: string;
  image: string;
  quote: string;
  rating: number;
  highlight: string;
}

export interface BlogPost {
  id: string;
  title: string;
  snippet: string;
  content: string[];
  image: string;
  readTime: string;
  category: string;
  author: string;
  date: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: 'workout' | 'coaching' | 'progress' | 'all';
}

export interface BookingFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  service: string;
  notes?: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  fitnessGoal: string;
  message: string;
}
