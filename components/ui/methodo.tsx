"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Brain, 
  Target, 
  Zap, 
  Trophy, 
  MonitorPlay, 
  Layout, 
  History,
  Star,
  ChevronRight,
  ShieldCheck,
  MousePointer2
} from "lucide-react";

export default function CourseExtras() {
  const methodology = [
    {
      step: "01",
      title: "First Principle Thinking",
      desc: "We skip rote memorization. Students learn the 'Why' behind every move to build a rock-solid foundation.",
      icon: <Brain className="w-6 h-6 md:w-7 md:h-7" />,
      accent: "#2563EB",
    },
    {
      step: "02",
      title: "Tactical Pattern Logic",
      desc: "Intensive drills to spot checkmate patterns and exchange sacrifices in milliseconds.",
      icon: <Target className="w-6 h-6 md:w-7 md:h-7" />,
      accent: "#EA580C",
    },
    {
      step: "03",
      title: "Psychological Edge",
      desc: "Advanced tournament mindset training to handle pressure and exploit opponent weaknesses.",
      icon: <Zap className="w-6 h-6 md:w-7 md:h-7" />,
      accent: "#F59E0B",
    }
  ];

  const tools = [
    { title: "24/7 Practice Zone", icon: <MonitorPlay className="w-5 h-5" />, desc: "Private arena for practice games anytime." },
    { title: "Smart Puzzle Engine", icon: <History className="w-5 h-5" />, desc: "Puzzles that adapt to your specific rating gaps." },
    { title: "Monthly Leaderboard", icon: <Trophy className="w-5 h-5" />, desc: "Compete for rankings and win exclusive merch." },
    { title: "Interactive Analysis", icon: <Layout className="w-5 h-5" />, desc: "Post-game reviews with engine insights." },
  ];

  return (
    <div className="bg-white font-sans selection:bg-[#F59E0B] selection:text-white overflow-hidden">
      
      {/* --- SECTION 1: COACHING METHODOLOGY --- */}
      <section className="relative py-16 md:py-24 bg-[#FDF6E9] overflow-hidden">
        {/* Ghost Decal */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[6rem] sm:text-[12rem] md:text-[20rem] font-[1000] text-black/5 leading-none select-none -z-0 tracking-tighter uppercase italic pointer-events-none whitespace-nowrap">
          METHOD
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
          <div className="flex flex-col items-center text-center mb-12 md:mb-16 space-y-3 md:space-y-4">
             <div className="flex items-center gap-2 md:gap-3">
                <div className="h-1 w-8 md:w-12 bg-[#2563EB]"></div>
                <span className="text-[#8B5E3C] font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em]">The Academy DNA</span>
                <div className="h-1 w-8 md:w-12 bg-[#F59E0B]"></div>
              </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter leading-none">
              Strategic <span className="text-[#2563EB]">Mastery.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {methodology.map((m, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-7 sm:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 group transition-all"
              >
                <div className="flex justify-between items-start mb-6 md:mb-8">
                   <div 
                    className="w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-6 transition-transform"
                    style={{ backgroundColor: m.accent }}
                   >
                    {m.icon}
                  </div>
                  <span className="text-3xl md:text-4xl font-[1000] text-slate-100 group-hover:text-slate-200 transition-colors italic">{m.step}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-[1000] text-[#1A1A1A] uppercase italic mb-3 tracking-tighter leading-tight">{m.title}</h3>
                <p className="text-slate-500 font-bold text-xs md:text-sm leading-relaxed">{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 2: THE ECOSYSTEM --- */}
      <section className="relative py-16 md:py-24 bg-[#1A1A1A] overflow-hidden">
        <div className="absolute inset-0 bg-[#2563EB]/5 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left: Interactive List */}
            <div className="space-y-8 md:space-y-10 order-1">
              <div className="space-y-3 md:space-y-4 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <Star className="text-[#F59E0B] fill-[#F59E0B]" size={16} />
                  <span className="text-white text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.4em]">The Digital Advantage</span>
                </div>
                <h2 className="text-3xl sm:text-5xl lg:text-7xl font-[1000] text-white uppercase italic leading-[1] lg:leading-[0.85] tracking-tighter">
                  More Than <br className="hidden sm:block" />
                  <span className="text-[#F59E0B]">Just Classes.</span>
                </h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                {tools.map((tool, idx) => (
                  <div key={idx} className="p-5 md:p-6 border border-white/10 rounded-[1.5rem] md:rounded-3xl bg-white/5 hover:bg-white/10 transition-all group">
                    <div className="text-[#F59E0B] mb-3 md:mb-4 group-hover:scale-110 transition-transform">
                      {tool.icon}
                    </div>
                    <h4 className="text-white font-black uppercase italic text-xs md:text-sm tracking-tighter mb-1">{tool.title}</h4>
                    <p className="text-slate-500 text-[10px] md:text-[11px] font-bold leading-snug">{tool.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Scrapbook Image */}
            <div className="relative order-2 px-2 md:px-0">
              {/* Overlapping Frames - Adjusted rotation for mobile safety */}
              <div className="absolute inset-0 border-[3px] border-[#2563EB] rounded-[2.5rem] md:rounded-[3.5rem] rotate-3 md:rotate-6" />
              <div className="absolute inset-0 bg-[#F59E0B] rounded-[2.5rem] md:rounded-[3.5rem] -rotate-2 md:-rotate-3 opacity-20" />
              
              <div className="relative rounded-[2.5rem] md:rounded-[3rem] border-4 border-white overflow-hidden shadow-2xl bg-slate-900 aspect-square group mx-auto max-w-[400px] lg:max-w-none">
                <img 
                  src="/chess1.webp" 
                  alt="Platform Preview" 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Floating UI Elements */}
                <div className="absolute top-4 left-4 md:top-8 md:left-8 p-3 md:p-4 bg-white/95 backdrop-blur-sm rounded-xl md:rounded-2xl shadow-2xl border border-slate-100">
                  <div className="flex items-center gap-1 md:gap-2 mb-0.5 md:mb-1">
                    <ShieldCheck className="w-3 h-3 text-[#2563EB]" />
                    <p className="text-[7px] md:text-[9px] font-black uppercase tracking-widest text-slate-400">System Status</p>
                  </div>
                  <p className="text-sm md:text-lg font-[1000] text-[#1A1A1A] italic leading-none">24/7 ACTIVE</p>
                </div>

                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 bg-[#F59E0B] text-white p-4 md:p-6 rounded-full border-[3px] md:border-4 border-white shadow-2xl rotate-12 group-hover:rotate-0 transition-transform">
                   <MousePointer2 className="w-6 h-6 md:w-8 md:h-8" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- FINAL COMPACT CTA --- */}
      <section className="py-12 md:py-16 bg-white px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-[#1A1A1A] rounded-[2rem] md:rounded-[2.5rem] p-7 md:p-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 shadow-2xl shadow-blue-900/10 border border-slate-100 text-center md:text-left">
            <div className="space-y-1">
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-[1000] text-white uppercase italic tracking-tighter leading-none">Ready To Move?</h3>
              <p className="text-[#F59E0B] font-bold uppercase text-[9px] md:text-[10px] tracking-[0.2em]">Next batch enrollment closes soon.</p>
            </div>
            
            <button className="w-full md:w-auto group px-8 md:px-10 py-4 md:py-5 bg-[#F59E0B] text-white font-[1000] uppercase italic tracking-widest rounded-xl md:rounded-2xl shadow-xl hover:bg-[#2563EB] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 text-sm">
              Claim Your Seat
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}