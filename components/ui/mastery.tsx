"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Download, Info, ShieldCheck } from 'lucide-react';

const MasteryRoadmap: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-[#2563EB]/5 blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[#F59E0B]/5 blur-[100px] -z-10" />

      {/* Ghost Background Decal */}
      <div className="hidden lg:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-[1000] text-slate-50 leading-none select-none -z-10 tracking-tighter uppercase italic">
        STEPS
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        
        {/* --- HEADER --- */}
        <div className="text-center space-y-4 mb-12 md:mb-20">
          <div className="flex items-center justify-center gap-3">
            <div className="h-1 w-8 bg-[#2563EB]"></div>
            <span className="text-[#8B5E3C] font-black text-[10px] uppercase tracking-[0.4em]">Mastery Path</span>
            <div className="h-1 w-8 bg-[#F59E0B]"></div>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-[1000] text-[#1A1A1A] leading-none uppercase italic tracking-tighter">
            Basic To <span className="text-[#2563EB]">Master</span> <br />
            In <span className="text-[#F59E0B]">8 Steps.</span>
          </h2>
        </div>

        {/* --- IMAGE CONTAINER --- */}
        <div className="flex justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-5xl group" // This "max-w-5xl" balances the size on desktop
          >
            <div className="relative bg-white p-2 md:p-3 rounded-2xl md:rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100">
              
              {/* Image with object-contain to ensure it's never cut off */}
              <img 
                src="/course.jpeg" // Change this to your actual image path
                alt="PriyaRang Chess Academy Mastery Path"
                className="w-full h-auto rounded-xl md:rounded-[2rem] block"
              />

              {/* Decorative Corner Accent */}
              <div className="absolute -top-2 -right-2 bg-[#F59E0B] p-3 rounded-2xl shadow-lg hidden md:block">
                <ShieldCheck size={20} className="text-white" />
              </div>
            </div>
          </motion.div>
        </div>


      </div>
    </section>
  );
};

export default MasteryRoadmap;