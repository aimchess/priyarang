"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import Link from 'next/link';

const MasteryRoadmap: React.FC = () => {
  return (
    <section className="py-16 md:py-32 bg-white relative overflow-hidden font-sans">
      
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-[#2563EB]/5 blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[#F59E0B]/5 blur-[100px] -z-10" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        
        {/* --- 1. HEADER --- */}
        <div className="text-center space-y-4 mb-12 md:mb-20">
          <div className="flex items-center justify-center gap-3">
            <div className="h-1 w-8 bg-[#2563EB]"></div>
            <span className="text-[#8B5E3C] font-black text-[10px] uppercase tracking-[0.4em]">Mastery Path</span>
            <div className="h-1 w-8 bg-[#F59E0B]"></div>
          </div>
          
          <h2 className="text-3xl md:text-6xl font-[1000] text-[#1A1A1A] leading-none uppercase italic tracking-tighter">
            Basic To <span className="text-[#2563EB]">Master</span> <br />
            In <span className="text-[#F59E0B]">8 Steps.</span>
          </h2>
        </div>

        {/* --- 2. THE IMAGE (WITH YELLOW SANDWICH BORDER) --- */}
        <div className="flex flex-col items-center gap-12 md:gap-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-5xl"
          >
            {/* OUTER BORDER & YELLOW FILL */}
            <div className="bg-[#F59E0B] p-1.5 md:p-3 rounded-[2rem] md:rounded-[3.5rem] border-2 border-black shadow-2xl">
              {/* INNER BORDER & IMAGE */}
              <div className="rounded-[1.4rem] md:rounded-[2.8rem] border-2 border-black overflow-hidden bg-white">
                <img 
                  src="/course.jpeg" 
                  alt="PriyaRang Chess Academy Mastery Path"
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </motion.div>

          {/* --- 3. PARTNERSHIP BANNER --- */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-5xl bg-slate-50 border border-slate-200 rounded-[2.5rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="text-center md:text-left space-y-4">
              <div className="flex items-center justify-center md:justify-start gap-3">
                <div className="bg-[#2563EB]/10 p-2 rounded-xl">
                  <BookOpen size={24} className="text-[#2563EB]" />
                </div>
                <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#2563EB]">For Educational Partners</span>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-3xl md:text-4xl font-[1000] text-slate-900 uppercase tracking-tighter leading-none italic">
                  Want to start your <br className="hidden md:block" />
                  own <span className="text-[#2563EB]">Academy?</span>
                </h3>
                <p className="text-slate-500 font-bold text-sm md:text-lg max-w-xl">
                  Save years of planning. Get our professionally ready-to-use, FIDE-aligned curriculum today.
                </p>
              </div>
            </div>

            {/* BUTTON SECTION */}
            <div className="shrink-0">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-4 px-10 py-5 bg-[#2563EB] text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] rounded-2xl shadow-[0_6px_0_#1E40AF] hover:shadow-[0_3px_0_#1E40AF] hover:translate-y-[3px] active:shadow-none transition-all duration-200"
              >
                Buy Our Curriculum
                <ArrowUpRight size={20} strokeWidth={3} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default MasteryRoadmap;