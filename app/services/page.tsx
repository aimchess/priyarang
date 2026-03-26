"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  UserCheck, 
  Users, 
  Clock, 
  Gamepad2, 
  Globe, 
  Zap, 
  BrainCircuit, 
  Trophy, 
  Target, 
  CheckCircle2,
  Lightbulb,
  ShieldCheck
} from 'lucide-react';
import CompactPriyarangCTA from '@/components/demo-booking-cta';
import ServicesBanner from '@/components/ui/serviceBanner';

// 1. Import the modal hooks
import { useDemoModal } from "@/context/DemoContext";
import { useJoinModal } from "@/src/context/JoinContext";

export default function ServicesPage() {
  // 2. Initialize the modal triggers
  const { openDemoModal } = useDemoModal();
  const { openJoinModal } = useJoinModal();

  return (
    <div className="bg-white font-sans selection:bg-[#F59E0B] selection:text-white overflow-hidden py-14">
      
      <ServicesBanner/>

      {/* --- 2. PRIMARY OFFERINGS (1-on-1 & Group) --- */}
      <section className="py-12 md:py-20 px-4 sm:px-6 lg:px-12">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">
            {/* 1-on-1 Class */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }} 
              className="relative bg-white rounded-[2.5rem] md:rounded-[3rem] p-6 sm:p-10 border border-slate-100 shadow-2xl shadow-blue-900/10 group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#2563EB]/5 rounded-bl-full" />
              <div className="space-y-6 relative z-10">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-[#2563EB] rounded-2xl flex items-center justify-center shadow-lg">
                  <UserCheck className="w-7 h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-3xl md:text-4xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter">
                  Online <span className="text-[#2563EB]">1-on-1</span> Class
                </h3>
                <ul className="space-y-4">
                  {[
                    "Personalized Attention & Custom Pace",
                    "Immediate Feedback on Every Move",
                    "Flexible Scheduling for Busy Students",
                    "Deep Focus on Individual Weaknesses"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-bold text-slate-600">
                      <CheckCircle2 size={18} className="text-[#2563EB] shrink-0 mt-0.5" /> 
                      {item}
                    </li>
                  ))}
                </ul>
                {/* 3. Changed Link to button with openDemoModal */}
                <button
                  onClick={openJoinModal}
                  className="w-full py-4 bg-[#1A1A1A] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-[#2563EB] active:scale-95 transition-all text-xs flex items-center justify-center"
                >
                  Enroll Private Session
                </button>
              </div>
            </motion.div>

            {/* Group Class */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -10 }} 
              className="relative bg-[#1A1A1A] rounded-[2.5rem] md:rounded-[3rem] p-6 sm:p-10 shadow-2xl group"
            >
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#F59E0B]/10 rounded-bl-full" />
              <div className="space-y-6 relative z-10">
                <div className="w-14 h-14 md:w-16 md:h-16 bg-[#F59E0B] rounded-2xl flex items-center justify-center shadow-lg">
                  <Users className="w-7 h-7 md:w-8 md:h-8 text-white" />
                </div>
                <h3 className="text-3xl md:text-4xl font-[1000] text-white uppercase italic tracking-tighter">
                  Online <span className="text-[#F59E0B]">Group</span> Class
                </h3>
                <ul className="space-y-4">
                  {[
                    "Interactive Learning with Peers",
                    "Competitive Puzzle Races",
                    "Global Community Interaction",
                    "Collaborative Game Analysis"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-bold text-slate-400">
                      <CheckCircle2 size={18} className="text-[#F59E0B] shrink-0 mt-0.5" /> 
                      {item}
                    </li>
                  ))}
                </ul>
                {/* 4. Changed Link to button with openJoinModal */}
                <button
                  onClick={openJoinModal}
                  className="w-full py-4 bg-[#F59E0B] text-white rounded-2xl font-black uppercase tracking-widest hover:bg-orange-700 active:scale-95 transition-all text-xs flex items-center justify-center"
                >
                  Join A Batch
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 3. THE "WHY" GRID --- */}
      <section className="py-16 md:py-24 bg-slate-50 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
          <div className="text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-[1000] text-[#1A1A1A] leading-tight md:leading-none uppercase italic tracking-tighter">
              Why Learn <span className="text-[#2563EB]">Online?</span>
            </h2>
            <p className="text-slate-500 font-bold max-w-xl mx-auto uppercase text-[10px] md:text-xs tracking-[0.2em]">The Digital Evolution of Chess</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { title: "Flexibility", desc: "Learn at your own pace from the comfort of home.", icon: Clock, color: "#2563EB" },
              { title: "Interactive", desc: "Gamified puzzles and interactive digital tools.", icon: Gamepad2, color: "#EA580C" },
              { title: "24/7 Access", desc: "Revisit lessons and practice anytime, anywhere.", icon: Zap, color: "#F59E0B" },
              { title: "Global Reach", desc: "Connect with chess enthusiasts across 20+ nations.", icon: Globe, color: "#2563EB" }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 md:p-8 rounded-[2rem] border border-slate-100 shadow-xl group hover:border-[#2563EB] transition-all">
                <feature.icon size={32} style={{ color: feature.color }} className="mb-4 md:mb-6 group-hover:scale-110 transition-transform" />
                <h4 className="text-lg md:text-xl font-[900] text-[#1A1A1A] uppercase tracking-tighter mb-2">{feature.title}</h4>
                <p className="text-xs md:text-sm font-bold text-slate-500 leading-snug">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. PLATFORM BENEFITS (TECH-FOCUSED) --- */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-12 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-center">
            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
              <div className="space-y-3 md:space-y-4">
                <h2 className="text-3xl sm:text-4xl md:text-6xl font-[1000] text-[#1A1A1A] leading-tight md:leading-none uppercase italic tracking-tighter">
                  The <span className="text-[#2563EB]">PriyaRang</span> Advantage
                </h2>
                <p className="text-base md:text-lg font-bold text-slate-600">Our custom ecosystem is designed by international players to provide the best online chess coaching in India.</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 text-left">
                {[
                  "FIDE Rated International Trainers",
                  "Weekly Online Practice Tournaments",
                  "Detailed Game Analysis & Doubt Clearing",
                  "Proprietary Assignment & Learning System",
                  "Performance Measurement Tools",
                  "Structured curriculum powered by SkillMate™"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <ShieldCheck size={20} className="text-[#F59E0B] shrink-0" />
                    <span className="text-xs md:text-sm font-[900] text-[#1A1A1A] uppercase tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 relative order-last lg:order-none">
               <div className="absolute inset-0 bg-[#2563EB] rounded-[2.5rem] md:rounded-[3rem] rotate-6 opacity-10" />
               <div className="relative rounded-[2.5rem] md:rounded-[3rem] border-4 border-[#1A1A1A] overflow-hidden shadow-2xl bg-slate-100 aspect-square mx-auto max-w-[400px] lg:max-w-none">
                  <img src="/chess.jpeg" alt="Chess Platform" className="w-full h-full object-contain p-6 md:p-8" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. COGNITIVE BENEFITS (BRAIN POWER) --- */}
      <section className="py-16 md:py-24 bg-[#1A1A1A] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
          <div className="text-center mb-12 md:mb-20 space-y-3 md:space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-[1000] uppercase italic tracking-tighter">
              Strategic <span className="text-[#F59E0B]">Brain Training</span>
            </h2>
            <p className="text-[#F59E0B] font-bold text-[10px] md:text-sm uppercase tracking-widest">More than just a game</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Higher IQ", desc: "Calculation, logic, and puzzle-solving boost overall cognitive scores.", icon: BrainCircuit, color: "#2563EB" },
              { title: "Spark Creativity", desc: "Chess is an art; finding out-of-the-box moves trains the creative brain.", icon: Lightbulb, color: "#F59E0B" },
              { title: "Improves Focus", desc: "Practicing concentration ensures you stay one step ahead of the opponent.", icon: Target, color: "#EA580C" },
              { title: "Mental Strength", desc: "Training to think strategically makes the mind resilient and sharp.", icon: Trophy, color: "#2563EB" }
            ].map((benefit, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] hover:bg-white/10 transition-all text-center">
                <div className="w-14 h-14 md:w-16 md:h-16 mx-auto mb-6 rounded-2xl flex items-center justify-center border-2 border-white/20">
                  <benefit.icon className="w-7 h-7 md:w-8 md:h-8" style={{ color: benefit.color }} />
                </div>
                <h4 className="text-lg md:text-xl font-[1000] uppercase italic mb-3 md:mb-4 tracking-tighter">{benefit.title}</h4>
                <p className="text-[11px] md:text-xs font-bold text-slate-400 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="py-4 md:py-8">
        <CompactPriyarangCTA/>
      </div>

    </div>
  );
}