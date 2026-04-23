'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Plane, Map, ShieldCheck, Languages, Zap, Search, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function LandingPage() {
  const { t } = useTranslation();

  const scrollToHowItWorks = () => {
    document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 overflow-hidden font-sans">
      {/* Hero Section */}
      <section className="relative px-6 pt-16 pb-24 md:pt-28 md:pb-40">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-center gap-2">
              <span className="px-3 py-1 rounded-full bg-stage1/10 text-stage1 text-[9px] font-black tracking-[0.2em] uppercase">
                AI-Powered Travel v2.0
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-zinc-900 dark:text-white leading-[0.9]">
              YATRA <span className="text-stage1 italic">AI</span>
            </h1>
            
            <p className="max-w-lg mx-auto text-base md:text-lg text-zinc-500 dark:text-zinc-400 font-bold leading-relaxed opacity-80">
              The world's first multi-language travel engine designed for the diverse heart of India.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link href="/signup">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 bg-stage1 text-white rounded-[1.5rem] text-lg font-black shadow-xl shadow-stage1/30 hover:bg-stage1/90 transition-all flex items-center gap-2"
                >
                  Start Planning <ChevronRight className="w-5 h-5" />
                </motion.button>
              </Link>
              <button 
                onClick={scrollToHowItWorks}
                className="px-8 py-4 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white rounded-[1.5rem] text-lg font-black hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-all border-2 border-transparent"
              >
                How it works
              </button>
            </div>
          </motion.div>
        </div>

        {/* Dynamic Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full -z-0">
          <div className="absolute top-10 right-10 w-[20rem] h-[20rem] bg-stage1/5 rounded-full blur-[100px] animate-pulse" />
          <div className="absolute bottom-10 left-10 w-[15rem] h-[15rem] bg-stage2/10 rounded-full blur-[80px]" />
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="px-6 py-20 bg-zinc-50 dark:bg-zinc-900/40 relative">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-2">
             <h2 className="text-3xl md:text-4xl font-black italic tracking-tighter">Your Journey in 3 Stages</h2>
             <p className="text-zinc-500 font-bold uppercase tracking-widest text-[9px]">Simple. Fast. Smart.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <StepCard 
               step="01" 
               title="Preferences" 
               desc="Select your budget, diet, and group size. We speak 6 Indian languages." 
               icon={Search} 
               color="bg-stage1" 
             />
             <StepCard 
               step="02" 
               title="Deep-Dive" 
               desc="Our AI scans real-time weather, festivals, and transport safety for you." 
               icon={Zap} 
               color="bg-stage2" 
             />
             <StepCard 
               step="03" 
               title="Finalize" 
               desc="Check your day-to-day round-trip plan and export your professional PDF." 
               icon={CheckCircle2} 
               color="bg-stage3" 
             />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: Languages, title: "Multilingual", desc: "Hindi, Tamil, Marathi, Bengali & more", color: "text-stage1" },
            { icon: Plane, title: "Real-time Data", desc: "Live weather, hotels & logistics", color: "text-stage2" },
            { icon: Map, title: "AI Itineraries", desc: "Smarter routes for better travel", color: "text-stage3" },
            { icon: ShieldCheck, title: "Safe & Secure", desc: "Cultural tips & safety alerts", color: "text-blue-500" },
          ].map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="space-y-3 text-center md:text-left p-6 bg-white dark:bg-zinc-900 rounded-[2rem] shadow-sm hover:shadow-md transition-all border border-zinc-100 dark:border-zinc-800"
            >
              <div className={`w-12 h-12 rounded-xl bg-zinc-50 dark:bg-zinc-900 shadow-sm flex items-center justify-center mx-auto md:mx-0 ${feature.color}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black tracking-tight">{feature.title}</h3>
              <p className="text-zinc-500 dark:text-zinc-400 font-bold text-xs leading-relaxed opacity-70">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StepCard({ step, title, desc, icon: Icon, color }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="p-8 bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-lg border border-zinc-50 dark:border-zinc-800 space-y-6 group hover:translate-y-[-4px] transition-all"
    >
      <div className="flex justify-between items-center">
        <span className={`text-3xl font-black italic opacity-20 ${color.replace('bg-', 'text-')}`}>{step}</span>
        <div className={`p-3 ${color} rounded-2xl shadow-lg shadow-black/5`}>
           <Icon className="text-white w-6 h-6" />
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-xl font-black tracking-tight uppercase leading-none">{title}</h4>
        <p className="text-zinc-500 font-bold text-xs leading-relaxed opacity-80">{desc}</p>
      </div>
    </motion.div>
  );
}
