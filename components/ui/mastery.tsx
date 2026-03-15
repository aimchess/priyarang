"use client";

import React from 'react';
import { motion } from 'framer-motion';

const MasteryRoadmap: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-[#2563EB]/5 blur-[100px] -z-10" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-[#F59E0B]/5 blur-[100px] -z-10" />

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

        {/* --- IMAGE CONTAINER WITH CUSTOM BORDER --- */}
        <div className="flex justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-5xl"
          >
            {/* 
                OUTER BORDER & YELLOW FILL:
                border-black = First black line
                bg-[#F59E0B] = Middle yellow color
                p-1.5 = Thickness of the yellow part
            */}
            <div className="bg-[#F59E0B] p-1.5 md:p-2 rounded-2xl md:rounded-[2.5rem] border-2 border-black shadow-2xl">
              
              {/* 
                  INNER BORDER:
                  border-2 border-black = Second black line
              */}
              <div className="rounded-xl md:rounded-[2rem] border-2 border-black overflow-hidden bg-white">
                <img 
                  src="/course.jpeg" 
                  alt="PriyaRang Chess Academy Mastery Path"
                  className="w-full h-auto block"
                />
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default MasteryRoadmap;