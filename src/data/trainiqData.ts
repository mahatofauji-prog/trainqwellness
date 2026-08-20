import { ServiceItem, PricingPlan, TestimonialItem, BlogPost, GalleryItem } from '../types';

export const BUSINESS_INFO = {
  name: 'Trainiq Wellness',
  tagline: 'Personalized Fitness. Without the Cost of Personal Training.',
  subtagline: 'Structured workout plans and expert guidance designed around your goal, fitness level, schedule, and lifestyle.',
  founder: 'Deepak Vishwakarma',
  founderTitle: 'ACSM Certified Fitness Professional | Coach Alpha',
  logo: 'https://profile.nextapsolutions.com/uploads/vcards/profiles/188417/052ff59e-84b6-4972-a900-68632cf615b0.jpg',
  phone: '+91 9113888596',
  phoneClean: '919113888596',
  email: 'hello.trainiqwellness@gmail.com',
  location: 'Mumbai, Maharashtra, India',
  mapQuery: 'Mumbai, Maharashtra, India',
  whatsappUrl: 'https://api.whatsapp.com/send?phone=919113888596&text=Hello%20Trainiq%20Wellness%2C%20I%20would%20like%20to%20know%20more%20about%20your%20fitness%20programs.',
  instagramUrl: 'https://www.instagram.com/trainiqwellness?igsh=MThhbzRhNnB3Y3l2eA==&igsi=MThhbzRhNnB3Y3l2eA==',
  facebookUrl: 'https://www.facebook.com/share/18yTbj8ZCp/',
  instagramHandle: '@trainiqwellness',
  facebookHandle: 'Trainiq Wellness',
  youtubeVideoId: 'HZNS1ibd-pk',
  youtubeEmbed: 'https://www.youtube.com/embed/HZNS1ibd-pk',
  featuredVideoUrl: 'https://www.youtube.com/embed/HZNS1ibd-pk?autoplay=1',
  profileImage: 'https://profile.nextapsolutions.com/uploads/vcards/profiles/188417/052ff59e-84b6-4972-a900-68632cf615b0.jpg',
  qrCodeImage: 'https://profile.nextapsolutions.com/uploads/vcards/payment_link_image/192029/Screenshot-2026-05-31-145649.png',
  paymentDescriptionImage: 'https://profile.nextapsolutions.com/uploads/vcards/payment_link_description/192030/Screenshot-2026-08-19-124440.png',
  hours: [
    { days: 'Monday – Friday', time: '07:00 AM – 07:00 PM (IST)' },
    { days: 'Saturday', time: 'By Appointment / Online Support' },
    { days: 'Sunday', time: 'Rest & Recovery / Closed' }
  ]
};

export const PAYMENT_INFO = {
  upiId: 'deepak.trainiq@okhdfcbank',
  merchantName: 'Trainiq Wellness / Deepak Vishwakarma',
  qrImage: 'https://profile.nextapsolutions.com/uploads/vcards/payment_link_image/192029/Screenshot-2026-05-31-145649.png',
  paymentProofImage: 'https://profile.nextapsolutions.com/uploads/vcards/payment_link_description/192030/Screenshot-2026-08-19-124440.png',
  accountHolder: 'Deepak Vishwakarma (Trainiq Wellness)',
  accountNumber: '50100482910482',
  ifscCode: 'HDFC0001234',
  bankName: 'HDFC Bank Ltd, Mumbai'
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'fitness-assessment',
    title: '1. Fitness Assessment & Consultation',
    shortDesc: 'A comprehensive one-on-one evaluation to understand your goals, training background, biomechanics, and daily lifestyle.',
    fullDesc: 'Before jumping into any workout routine, an in-depth baseline evaluation is essential. We assess your past training experience, medical history, movement quality, joint mobility, posture, daily schedule, and dietary habits to establish a realistic, injury-free starting point tailored specifically for your body.',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/services/191127/73680cfc-6fe9-40ae-b8b1-121b2b1d9e36-(1).jpg',
    features: [
      'Comprehensive Movement & Posture Screening',
      'Goal Setting (Fat Loss, Muscle Gain, Endurance, Stamina)',
      'Training History & Injury Risk Analysis',
      'Schedule & Equipment Availability Audit',
      'Detailed Personalized Feedback Report'
    ],
    idealFor: 'Beginners, returnees to the gym, or anyone who feels stuck with generic routines.',
    tag: 'Starting Point'
  },
  {
    id: 'personalized-training-plan',
    title: '2. Personalized Training Plan',
    shortDesc: 'A custom, science-backed workout program built specifically around your body, available gym equipment, and weekly time budget.',
    fullDesc: 'Forget copy-paste influencer workout splits that lead to plateaus and burnout. We engineer your entire training architecture with progressive overload principles, proper exercise selection, exact rep/set targets, rest intervals, and warm-up routines tailored to your environment (commercial gym, home gym, or bodyweight).',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/services/191131/8d2445e9-7dd5-4544-9a26-03ebb4da315a-(1).jpg',
    features: [
      'Custom Split (Full Body, Upper/Lower, or Push/Pull/Legs)',
      'Gym & Home Friendly Variations',
      'Progressive Overload Tracking Protocol',
      'Warm-Up, Mobility & Cool-Down Routines Included',
      'Form Video Cues & Technique Instructions'
    ],
    idealFor: 'Self-motivated individuals who want a rock-solid scientific blueprint to execute with confidence.',
    tag: 'Core Blueprint'
  },
  {
    id: 'coaching-progress-support',
    title: '3. Coaching & Progress Support',
    shortDesc: 'Continuous expert mentorship, weekly accountability, form video reviews, and strategic program adjustments as your body evolves.',
    fullDesc: 'A workout plan is only as good as its execution and consistency. Our Coaching & Progress Support provides direct access to Coach Deepak Vishwakarma (ACSM Certified). Get your exercise execution videos critiqued, track weekly metric milestones, overcome plateaus with smart deloads, and stay accountable every single week.',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/services/191135/0a78fa02-e2bc-45bf-82c9-d9850f4e88ef-(1).jpg',
    features: [
      'Weekly Progress Check-ins & Milestone Reviews',
      'Exercise Form & Video Technique Critiques',
      'Adaptive Program Tweaks as You Grow Stronger',
      'Direct WhatsApp Coach Support & Q&A',
      'Habit Building & Consistency Mentorship'
    ],
    idealFor: 'Anyone wanting personal trainer results, accountability, and form guidance without paying ₹15,000–₹25,000/month.',
    tag: 'Most Popular'
  },
  {
    id: 'special-population-programs',
    title: '4. Special Population Programs',
    shortDesc: 'Individualized, medical-aware exercise programming designed around health conditions such as PCOS, Diabetes, and hypertension.',
    fullDesc: 'Exercise is medicine when prescribed correctly. We design specialized training regimens backed by ACSM guidelines for individuals managing conditions like PCOS/PCOD, Type 2 Diabetes, insulin resistance, hypertension, or lower back issues. Each session is calculated to optimize hormonal balance, insulin sensitivity, and safe joint mechanics.',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/services/191754/Screenshot-2026-08-18-205001.png',
    features: [
      'PCOS / PCOD Hormonal Balance & Fat Loss Protocols',
      'Insulin Sensitivity & Diabetes Support Routines',
      'Low-Impact Joint Friendly Modifications',
      'Stress Reduction & Cortisol-Aware Intensity',
      'Safe Progressive Conditioning'
    ],
    idealFor: 'Individuals needing safe, doctor-compatible, and health-focused exercise adaptation.',
    tag: 'Health & Wellness'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'assessment-plan',
    title: 'Fitness Assessment & Consultation',
    originalPrice: '₹699',
    price: '₹499',
    billingPeriod: 'one-time',
    description: 'The essential 1-on-1 diagnostic evaluation to establish your baseline and get crystal-clear fitness clarity.',
    features: [
      '1-on-1 Deep Dive Video/Audio Consultation',
      'Movement, Posture & Experience Audit',
      'Target Goal Feasibility & Timeline Analysis',
      'Personalized Strategy & Recommendations',
      'Fitness Starting Checklist'
    ],
    actionText: 'Book Assessment',
    badge: 'Save ₹200'
  },
  {
    id: 'training-plan',
    title: 'Personalized Training Plan',
    originalPrice: '₹2,499',
    price: '₹1,499',
    billingPeriod: 'custom blueprint',
    description: 'A completely customized, structured multi-week training program built for your body and schedule.',
    features: [
      'Everything in Fitness Assessment',
      'Fully Custom Periodized Workout Program',
      'Exercise Selection based on Available Equipment',
      'Rep, Set & Progressive Overload Tracking Guide',
      'Exercise Demo Video Library & Form Cues',
      'Warm-up & Mobility Conditioning Routines'
    ],
    actionText: 'Get Workout Plan',
    badge: 'Popular Choice',
    isPopular: true
  },
  {
    id: 'coaching-plan',
    title: 'Coaching & Progress Support',
    originalPrice: '₹3,999',
    price: '₹2,999',
    billingPeriod: 'per month',
    description: 'The ultimate coaching experience with continuous expert guidance, weekly check-ins, and direct accountability.',
    features: [
      'Everything in Personalized Training Plan',
      'Weekly 1-on-1 Progress Audits & Metric Tracking',
      'Unlimited Form Video Analysis & Feedback',
      'Adaptive Program Updates as You Advance',
      'Direct WhatsApp Coach Access for Questions',
      'Lifestyle & Consistency Habit Coaching'
    ],
    actionText: 'Join Coaching Program',
    badge: 'Best Value'
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Priya',
    role: 'Working Professional, Mumbai',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/testimonials/191103/9294ad148fa1365ea95bfbbe80200f13.jpg',
    quote: 'Trainiq Wellness has completely changed my approach to fitness. The personalized workouts and proper guidance helped me stay consistent and see real progress without overwhelming my busy schedule.',
    rating: 5,
    highlight: 'Stayed consistent & saw real body transformation'
  },
  {
    id: 't-2',
    name: 'Harsh',
    role: 'Corporate Executive',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/testimonials/191104/a0183e01ba50404f0796597c57e7f320.jpg',
    quote: 'I really appreciate the attention and structured workout plans at Trainiq Wellness. The guidance is practical, motivating, and perfectly suited to my fitness goals and energy levels.',
    rating: 5,
    highlight: 'Practical, motivating & structured routines'
  },
  {
    id: 't-3',
    name: 'Kartikh & Anna',
    role: 'Fitness Enthusiasts & Couple',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/testimonials/191960/Screenshot-2026-08-19-122845.png',
    quote: 'Before Trainiq, I would go to the gym without really knowing what I was supposed to do. Having a structured plan made everything much easier. I now understand my exercises better and feel much more confident when I train.',
    rating: 5,
    highlight: 'Gained total gym confidence & clarity'
  },
  {
    id: 't-4',
    name: 'Anush',
    role: 'Software Engineer',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/testimonials/191964/Screenshot-2026-08-19-123055.png',
    quote: 'I had tried working out on my own several times but could not stay consistent. Trainiq gave me a clear structure to follow instead of randomly changing workouts. The guidance made it much easier for me to stay on track.',
    rating: 5,
    highlight: 'Overcame workout inconsistency'
  },
  {
    id: 't-5',
    name: 'Keerti',
    role: 'Lifestyle & Wellness Client',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/testimonials/191968/Screenshot-2026-08-19-123357.png',
    quote: 'The biggest difference for me was the personalization. Instead of following a generic workout from the internet, my training was structured around my goals, experience and routine. The ongoing guidance also kept me accountable.',
    rating: 5,
    highlight: 'True personalization & ongoing accountability'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191935/inbound932680701567811285.jpg',
    title: 'Functional Movement & Core Stability',
    category: 'workout'
  },
  {
    id: 'g-2',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191938/inbound4274593520588113703.jpg',
    title: 'Progressive Strength Training Session',
    category: 'workout'
  },
  {
    id: 'g-3',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191940/inbound1112585304229956489.jpg',
    title: 'Form Assessment & Technique Calibration',
    category: 'coaching'
  },
  {
    id: 'g-4',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191941/inbound7613949634814913050.jpg',
    title: 'Mobility & Joint Conditioning',
    category: 'workout'
  },
  {
    id: 'g-5',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191942/inbound4055308603415338807.jpg',
    title: 'Special Population Adaptation & Posture Work',
    category: 'coaching'
  },
  {
    id: 'g-6',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191943/inbound1910077894263040935.jpg',
    title: 'Personalized Workout Execution',
    category: 'workout'
  },
  {
    id: 'g-7',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191946/inbound9019228491506698004.jpg',
    title: 'Strength Development & Conditioning',
    category: 'progress'
  },
  {
    id: 'g-8',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191947/inbound6681522819170169154.jpg',
    title: 'Client Goal Tracking & Milestones',
    category: 'progress'
  },
  {
    id: 'g-9',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191948/inbound3319513984442121758.jpg',
    title: 'Guided Dumbbell & Free Weight Mastery',
    category: 'coaching'
  },
  {
    id: 'g-10',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/gallery/191949/inbound4333944796960479556.jpg',
    title: 'Athletic Conditioning & Endurance',
    category: 'progress'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-beginner-guide',
    title: 'How to Start Going to the Gym: A Beginner’s Complete Guide',
    snippet: 'Starting the gym can feel confusing and intimidating. You don\'t need a complicated routine—you need a structured, scientific approach matching your fitness level.',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/blogs/191951/ChatGPT-Image-Aug-19,-2026,-12_13_24-PM.png',
    readTime: '4 min read',
    category: 'Beginner Fitness',
    author: 'Deepak Vishwakarma (ACSM)',
    date: 'Aug 2026',
    content: [
      'Starting the gym can feel confusing. What exercises should you do? How many days should you train? How much weight should you lift?',
      'The good news is that you don’t need a complicated workout routine to get started. You need a structured approach that matches your current fitness level and goals.',
      '1. Start With a Clear Goal\nBefore choosing exercises, understand what you want to achieve. Your training will be different depending on whether your goal is fat loss, muscle building, strength, general fitness, or improving overall health.',
      '2. Don’t Train Every Day\nBeginners don’t need to spend hours in the gym 7 days a week. Starting with 3 to 4 well-structured sessions per week provides ample stimulus while allowing adequate recovery for your joints and nervous system.',
      '3. Master Fundamental Compound Movements\nFocus on movement patterns rather than isolated muscle confusion. Squats, hinges, pushes, pulls, and core carries build the foundation of strength and functional longevity.',
      '4. Track Your Numbers\nKeep a simple log of the weight you lift and repetitions completed. Sustainable progress comes from doing slightly more over weeks and months.'
    ]
  },
  {
    id: 'blog-gym-mistakes',
    title: 'Why Your Gym Workout Isn’t Working: 7 Mistakes That Stop Progress',
    snippet: 'Doing the same weights for months? Changing exercises too often? Discover the 7 hidden bottlenecks that keep gym-goers from seeing tangible body results.',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/blogs/191952/ChatGPT-Image-Aug-19,-2026,-12_17_46-PM.png',
    readTime: '5 min read',
    category: 'Training Strategy',
    author: 'Deepak Vishwakarma (ACSM)',
    date: 'Aug 2026',
    content: [
      'If you have been working out consistently but your body looks and feels the exact same, you are likely falling into one of these 7 common programming traps:',
      '1. No Progressive Overload\nDoing the same weights and repetitions for months tells your body it has no reason to adapt. You must systematically challenge your muscles.',
      '2. Changing Workouts Too Often\n"Muscle confusion" isn’t a real programming strategy. If you change exercises every week, you never become skilled enough at any movement to overload it safely.',
      '3. Poor Exercise Technique\nMoving weight from point A to point B isn’t the same as stimulating the target muscle with mechanical tension.',
      '4. No Structured Program\nRandom exercises yield random results. A properly planned split ensures optimal frequency and volume distribution.',
      '5. Ignoring Recovery & Sleep\nYou don’t grow in the gym; you break down muscle fibers. You adapt and grow stronger while resting and sleeping.',
      '6. Not Tracking Anything\nIf you don’t measure performance, it’s impossible to know whether you’re progressing or regressing.',
      '7. Expecting Instant Results\nConsistency over 12–24 weeks matters infinitely more than one extreme workout that leaves you sore for a week.'
    ]
  },
  {
    id: 'blog-personalized-vs-generic',
    title: 'Personalized Workout Plans vs. Generic Gym Routines: What Makes the Difference?',
    snippet: 'You can find thousands of free workouts online. Why does a custom-built plan produce 3x better results? Here is the physiological and behavioral breakdown.',
    image: 'https://profile.nextapsolutions.com/uploads/vcards/blogs/191954/ChatGPT-Image-Aug-19,-2026,-12_20_32-PM.png',
    readTime: '6 min read',
    category: 'Coaching Insights',
    author: 'Deepak Vishwakarma (ACSM)',
    date: 'Aug 2026',
    content: [
      'You can find thousands of workout routines online in just a few seconds. So why would you need a personalized training plan?',
      'The answer is simple: your body, your goals, your biomechanics, your schedule, and your lifestyle are completely different from anyone else’s.',
      'Generic Workouts: Easy to Find, Hard to Adapt\nA generic workout routine might look professional, but it is created for a theoretical average person who doesn’t exist. It doesn’t consider your past knee injury, your desk job posture, your specific gym equipment, or your high-stress work week.',
      'The Trainiq Personalized Advantage\nWhen your program is built around your real-life constraints, you don’t skip sessions because the plan accommodates your lifestyle. Exercises match your joint structure, reducing injury risk to near zero.',
      'Personalization creates adherence. And adherence is the single most decisive factor in physical transformation.'
    ]
  }
];

export const COMPARISON_POINTS = [
  {
    feature: 'Customized to your body & lifestyle',
    trainiq: '100% Tailored to your goals, injuries & schedule',
    generic: 'Generic template made for anyone',
    trainer: 'Custom, but tied to gym schedules'
  },
  {
    feature: 'Monthly Investment',
    trainiq: '₹1,499 – ₹2,999 (High value)',
    generic: 'Free / ₹500 (Zero accountability)',
    trainer: '₹15,000 – ₹25,000 / month (High cost)'
  },
  {
    feature: 'ACSM Certified Scientific Guidance',
    trainiq: 'Yes — Evidence-based methodology',
    generic: 'Unverified social media fitness tips',
    trainer: 'Varies widely; often uncertified gym staff'
  },
  {
    feature: 'Flexibility & Independence',
    trainiq: 'Train anywhere, anytime with video form feedback',
    generic: 'High confusion on how to perform movements',
    trainer: 'Must coordinate schedules with trainer'
  },
  {
    feature: 'Special Population / Medical Awareness',
    trainiq: 'Specialized programs for PCOS, Diabetes & rehab',
    generic: 'Dangerous one-size-fits-all routines',
    trainer: 'Rarely trained in clinical conditions'
  },
  {
    feature: 'Continuous Progress Tracking',
    trainiq: 'Weekly check-ins, deloads & metric audits',
    generic: 'No tracking or guidance when stuck',
    trainer: 'In-person count only'
  }
];

export const FAQS = [
  {
    q: 'How does online personalized training work with Trainiq Wellness?',
    a: 'We begin with a thorough Fitness Assessment to evaluate your baseline, medical history, lifestyle, and goals. Coach Deepak Vishwakarma (ACSM Certified) then crafts a fully personalized training program for you with video instructions and tracking cues. You execute your workouts on your own schedule and send form videos for critique and weekly progress check-ins.'
  },
  {
    q: 'Do I need a commercial gym membership to follow this program?',
    a: 'Not at all! We build your program based on whatever equipment you have access to—whether that is a full commercial gym, a basic home dumbbell set, resistance bands, or bodyweight exercises.'
  },
  {
    q: 'How do you handle health conditions like PCOS, Diabetes, or past injuries?',
    a: 'Coach Deepak Vishwakarma is ACSM certified with training in Special Population programming. We adapt volume, exercise selection, and intensity to improve insulin sensitivity, avoid joint aggravation, and support hormonal balance without dangerous strain.'
  },
  {
    q: 'What is the difference between Trainiq and an expensive personal trainer in a gym?',
    a: 'Gym personal trainers typically cost ₹15,000 to ₹25,000 per month and simply count reps while you are at the gym. Trainiq Wellness provides the exact same structured, scientific programming, form video checks, and accountability at a fraction of the cost (₹1,499–₹2,999), while giving you the freedom to train on your own schedule.'
  },
  {
    q: 'How do I start and make a payment?',
    a: 'You can select a plan or book an assessment directly on this website, or connect via WhatsApp at +91 9113888596. We accept all major UPI, Google Pay, PhonePe, Paytm, and net banking options through our direct QR payment gateway.'
  }
];
