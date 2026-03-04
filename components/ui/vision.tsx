"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Zap, 
  ShieldCheck, 
  Compass
} from 'lucide-react';

export default function MissionVisionSection() {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- BACKGROUND ELEMENTS --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] sm:text-[15rem] md:text-[25rem] font-[1000] text-slate-50 leading-none select-none -z-0 tracking-tighter uppercase italic pointer-events-none whitespace-nowrap opacity-50 sm:opacity-100">
        PURPOSE
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* --- SECTION HEADER --- */}
        <div className="text-center mb-12 md:mb-20 space-y-3 md:space-y-4">
          <div className="flex items-center justify-center gap-2 md:gap-3">
            <div className="h-1 w-8 md:w-12 bg-[#2563EB]"></div>
            <span className="text-[#8B5E3C] font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em]">Strategic Foundation</span>
            <div className="h-1 w-8 md:w-12 bg-[#F59E0B]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[1000] text-[#1A1A1A] leading-tight uppercase italic tracking-tighter">
            Our <span className="text-[#2563EB]">Mission</span> & <span className="text-[#F59E0B]">Vision</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
          
          {/* --- MISSION CARD (Royal Blue Theme) --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="relative bg-white border border-slate-100 rounded-[2rem] md:rounded-[3rem] p-7 sm:p-10 md:p-14 shadow-2xl shadow-blue-900/5 group overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#2563EB]/5 rounded-bl-full -z-10 transition-colors group-hover:bg-[#2563EB]/10" />
            
            <div className="space-y-6 md:space-y-8 relative z-10">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#2563EB] rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200">
                <Target className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>

              <div className="space-y-3 md:space-y-4">
                <h3 className="text-3xl md:text-4xl font-[1000] text-[#1A1A1A] uppercase tracking-tighter italic">
                  Our <span className="text-[#2563EB]">Mission.</span>
                </h3>
                <p className="text-[#4A4A4A] font-bold text-base md:text-lg leading-relaxed">
                  To empower every student with a world-class, FIDE-rated curriculum that transcends the board. We aim to sharpen critical thinking, foster discipline, and build confidence through the timeless art of chess strategy.
                </p>
              </div>

              <ul className="space-y-3 pt-2">
                {['Expert FIDE Coaching', 'Structured Skill Path', 'Analytical Mindset'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-[#2563EB] transition-colors">
                    <ShieldCheck size={16} className="text-[#2563EB] shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* --- VISION CARD (Orange Theme) --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10 }}
            className="relative bg-[#1A1A1A] rounded-[2rem] md:rounded-[3rem] p-7 sm:p-10 md:p-14 shadow-2xl shadow-orange-900/10 group overflow-hidden"
          >
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-[#F59E0B]/10 rounded-bl-full -z-10 transition-colors group-hover:bg-[#F59E0B]/20" />

            <div className="space-y-6 md:space-y-8 relative z-10">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#F59E0B] rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg shadow-orange-900/40">
                <Compass className="w-6 h-6 md:w-8 md:h-8 text-white" />
              </div>

              <div className="space-y-3 md:space-y-4">
                <h3 className="text-3xl md:text-4xl font-[1000] text-white uppercase tracking-tighter italic">
                  Our <span className="text-[#F59E0B]">Vision.</span>
                </h3>
                <p className="text-slate-400 font-bold text-base md:text-lg leading-relaxed">
                  To be the global gold standard for chess education, creating a future where strategy is a universal language. We envision a world of young leaders who approach every life challenge with the precision of a Grandmaster.
                </p>
              </div>

              <div className="pt-4">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 md:px-6 py-2 md:py-3 rounded-full">
                  <Zap size={16} className="text-[#F59E0B] fill-[#F59E0B] shrink-0" />
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-white">Shaping Future Legends</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}