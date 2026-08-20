import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ArrowRight, 
  RefreshCw, 
  MessageCircle,
  Award
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/trainiqData';

interface InteractiveAssessmentProps {
  onSelectRecommendedPlan: (planTitle: string) => void;
}

export const InteractiveAssessment: React.FC<InteractiveAssessmentProps> = ({ 
  onSelectRecommendedPlan 
}) => {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('fat-loss');
  const [experience, setExperience] = useState('beginner');
  const [environment, setEnvironment] = useState('gym');
  const [days, setDays] = useState('3-4');
  const [height, setHeight] = useState('170');
  const [weight, setWeight] = useState('70');

  const goals = [
    { id: 'fat-loss', label: 'Fat Loss & Toning', icon: '🔥', desc: 'Shed excess fat while maintaining lean muscle' },
    { id: 'muscle-gain', label: 'Muscle Building & Strength', icon: '💪', desc: 'Structured hypertrophy & progressive overload' },
    { id: 'pcos-health', label: 'PCOS / Hormonal Health', icon: '🌸', desc: 'Insulin-sensitive, stress-managed low impact workouts' },
    { id: 'general-fitness', label: 'General Health & Posture', icon: '⚡', desc: 'Fix desk job posture, back pain & boost energy' }
  ];

  const experienceLevels = [
    { id: 'beginner', label: 'Beginner (< 6 months)', desc: 'Need exercise form guidance & confidence' },
    { id: 'intermediate', label: 'Intermediate (1–2 years)', desc: 'Stuck on plateaus or inconsistent routines' },
    { id: 'advanced', label: 'Advanced (2+ years)', desc: 'Need periodization & refined technique' }
  ];

  const environments = [
    { id: 'gym', label: 'Commercial Gym', desc: 'Full access to barbells, cables, & machines' },
    { id: 'home-equipment', label: 'Home Gym (Dumbbells/Bands)', desc: 'Limited weights at home' },
    { id: 'bodyweight', label: 'Bodyweight & Calisthenics', desc: 'Zero equipment workouts' }
  ];

  // Calculate BMI
  const hM = parseFloat(height) / 100;
  const wKg = parseFloat(weight);
  const bmi = hM > 0 && wKg > 0 ? (wKg / (hM * hM)).toFixed(1) : '22.0';

  const getBMIStatus = (val: number) => {
    if (val < 18.5) return { text: 'Underweight', color: 'text-amber-400' };
    if (val < 24.9) return { text: 'Normal Healthy Weight', color: 'text-lime-400' };
    if (val < 29.9) return { text: 'Overweight', color: 'text-amber-400' };
    return { text: 'Higher Weight Category', color: 'text-rose-400' };
  };

  const getRecommendedPlan = () => {
    if (goal === 'pcos-health') return 'Special Population PCOS / Health Plan';
    if (experience === 'beginner') return 'Personalized Training Plan + Video Form Support';
    return 'Coaching & Progress Support';
  };

  const handleSendToWhatsApp = () => {
    const text = `Hello Coach Deepak! I completed the Trainiq Fitness Assessment on your website:%0A%0A🎯 *Goal:* ${goals.find(g => g.id === goal)?.label}%0A📊 *Experience:* ${experienceLevels.find(e => e.id === experience)?.label}%0A🏋️ *Equipment:* ${environments.find(env => env.id === environment)?.label}%0A📅 *Weekly Days:* ${days} Days%0A⚖️ *Height/Weight:* ${height}cm / ${weight}kg (BMI: ${bmi})%0A%0A*Recommended Plan:* ${getRecommendedPlan()}%0A%0APlease let me know the next steps to start!`;
    window.open(`https://api.whatsapp.com/send?phone=${BUSINESS_INFO.phoneClean}&text=${text}`, '_blank');
  };

  return (
    <section id="fitness-assessment-tool" className="py-20 md:py-28 bg-zinc-950 relative border-b border-zinc-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full w-fit mx-auto">
            <span className="w-2 h-2 bg-lime-400 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-300">Interactive Blueprint</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight uppercase text-white">
            Find Your <span className="text-lime-400">Ideal Regimen</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base">
            Answer 4 quick questions to calculate your initial parameters and discover the exact training architecture recommended for you.
          </p>
        </div>

        {/* Card Container */}
        <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Step Progress Indicator */}
          <div className="flex items-center justify-between mb-8 pb-6 border-b border-zinc-800">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 bg-lime-400 text-black font-black text-xs flex items-center justify-center rounded">
                {step}
              </span>
              <span className="text-xs font-black uppercase tracking-widest text-zinc-300">
                {step === 1 && 'Step 1: Primary Goal'}
                {step === 2 && 'Step 2: Experience & Equipment'}
                {step === 3 && 'Step 3: Body Metrics & Frequency'}
                {step === 4 && 'Your Personalized Result'}
              </span>
            </div>
            <span className="text-xs text-zinc-500 font-mono">
              0{step} / 04
            </span>
          </div>

          {/* Wizard Steps */}
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Goal */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <h3 className="font-display font-black text-base uppercase tracking-wider text-white">
                  What is your primary fitness goal?
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {goals.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setGoal(item.id)}
                      className={`p-4 rounded-xl text-left border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                        goal === item.id
                          ? 'bg-lime-950/30 border-lime-400 text-white shadow-lg shadow-lime-400/10 ring-1 ring-lime-400'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{item.icon}</span>
                        <span className="font-bold text-sm text-white uppercase tracking-tight">{item.label}</span>
                      </div>
                      <p className="text-xs text-zinc-400">{item.desc}</p>
                    </button>
                  ))}
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3.5 bg-lime-400 hover:bg-white text-black font-black uppercase text-xs tracking-widest flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Next: Experience &amp; Equipment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Experience & Equipment */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-3">
                  <h3 className="font-display font-black text-xs uppercase tracking-wider text-zinc-300">
                    What is your training experience?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {experienceLevels.map((exp) => (
                      <button
                        key={exp.id}
                        onClick={() => setExperience(exp.id)}
                        className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                          experience === exp.id
                            ? 'bg-lime-950/30 border-lime-400 text-white ring-1 ring-lime-400'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <p className="font-black text-xs uppercase tracking-tight text-white">{exp.label}</p>
                        <p className="text-[11px] text-zinc-400 mt-1">{exp.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="font-display font-black text-xs uppercase tracking-wider text-zinc-300">
                    Where will you be working out?
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {environments.map((env) => (
                      <button
                        key={env.id}
                        onClick={() => setEnvironment(env.id)}
                        className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                          environment === env.id
                            ? 'bg-lime-950/30 border-lime-400 text-white ring-1 ring-lime-400'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <p className="font-black text-xs uppercase tracking-tight text-white">{env.label}</p>
                        <p className="text-[11px] text-zinc-400 mt-1">{env.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    onClick={() => setStep(1)}
                    className="px-4 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-400 text-xs font-bold uppercase tracking-wider hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="px-6 py-3.5 bg-lime-400 hover:bg-white text-black font-black uppercase text-xs tracking-widest flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Next: Metrics &amp; Schedule</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Body Metrics & Frequency */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                      Height (cm)
                    </label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-sm focus:border-lime-400 focus:outline-none"
                      placeholder="e.g. 170"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                      Current Weight (kg)
                    </label>
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-zinc-950 border border-zinc-800 text-white text-sm focus:border-lime-400 focus:outline-none"
                      placeholder="e.g. 70"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-2">
                    How many days per week can you realistically dedicate?
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['3', '4', '5+'].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDays(d)}
                        className={`py-3 rounded-lg border font-black uppercase text-xs tracking-wider cursor-pointer transition-all ${
                          days === d
                            ? 'bg-lime-950/40 border-lime-400 text-lime-400 ring-1 ring-lime-400'
                            : 'bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        {d} Days / Week
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="px-4 py-2.5 bg-zinc-950 border border-zinc-800 text-zinc-400 text-xs font-bold uppercase tracking-wider hover:text-white"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    className="px-7 py-3.5 bg-lime-400 hover:bg-white text-black font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-black" />
                    <span>Generate My Custom Blueprint</span>
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Results */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="p-6 rounded-xl bg-zinc-950 border border-lime-400/40 space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-lime-400 text-xs font-black uppercase tracking-wider">
                      <Award className="w-4 h-4" />
                      <span>Recommended Training Architecture</span>
                    </div>
                    <div className="px-3 py-1 rounded bg-zinc-900 text-xs text-zinc-300 border border-zinc-800">
                      Calculated BMI: <span className="font-bold text-white">{bmi}</span> ({getBMIStatus(parseFloat(bmi)).text})
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-black uppercase tracking-tight text-white">
                    {getRecommendedPlan()}
                  </h3>

                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                    Based on your target of <strong className="text-white">{goals.find(g => g.id === goal)?.label}</strong> across <strong className="text-white">{days} days/week</strong> in a <strong className="text-white">{environments.find(e => e.id === environment)?.label}</strong>, Coach Deepak recommends a structured progressive overload regimen with video form monitoring.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <p className="text-[10px] uppercase font-bold text-zinc-400">Weekly Frequency</p>
                      <p className="text-sm font-black text-lime-400">{days} Sessions</p>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <p className="text-[10px] uppercase font-bold text-zinc-400">Environment</p>
                      <p className="text-sm font-black text-lime-400">{environments.find(e => e.id === environment)?.label.split(' ')[0]}</p>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <p className="text-[10px] uppercase font-bold text-zinc-400">Progression Mode</p>
                      <p className="text-sm font-black text-lime-400">Linear + Deload</p>
                    </div>
                    <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-center">
                      <p className="text-[10px] uppercase font-bold text-zinc-400">Coach Review</p>
                      <p className="text-sm font-black text-lime-400">ACSM Certified</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Retake Assessment</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={handleSendToWhatsApp}
                      className="flex-1 sm:flex-none px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send to Coach via WhatsApp</span>
                    </button>

                    <button
                      onClick={() => onSelectRecommendedPlan(getRecommendedPlan())}
                      className="flex-1 sm:flex-none px-5 py-3.5 bg-lime-400 hover:bg-white text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <span>Enroll in Plan</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
