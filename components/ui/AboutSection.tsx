"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Star, 
  Trophy, 
  Quote
} from 'lucide-react';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#2563EB]/5 blur-[80px] md:blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#F59E0B]/5 blur-[80px] md:blur-[120px] -z-10" />

      {/* Ghost Background Decal - Hidden on mobile for better legibility */}
      <div className="hidden md:block absolute top-1/2 left-10 -translate-y-1/2 text-[12rem] lg:text-[18rem] font-[1000] text-slate-50 leading-none select-none -z-10 tracking-tighter uppercase italic">
        LEGACY
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 md:gap-16 lg:gap-24 items-center">
          
          {/* --- LEFT COLUMN: EDITORIAL IMAGE COMPOSITION --- */}
          <div className="relative order-2 lg:order-1 mt-12 lg:mt-0">
            <div className="relative w-full max-w-[500px] h-[380px] sm:h-[450px] md:h-[500px] mx-auto lg:mx-0">
              
              {/* Main Image: Top Left */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute top-0 left-0 w-[85%] sm:w-[80%] h-[75%] sm:h-[70%] z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden border-[6px] md:border-[8px] border-white shadow-2xl lg:rotate-[-3deg]"
              >
                <img 
                  src="/about.webp" 
                  alt="Students learning"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Secondary Image: Bottom Right */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-0 right-0 w-[60%] sm:w-[65%] h-[50%] sm:h-[55%] z-20 rounded-[1.5rem] md:rounded-[2.5rem] border-[6px] md:border-[8px] border-white shadow-2xl md:rotate-[6deg] overflow-hidden bg-slate-100"
              >
                <img 
                  src="/tour.jpg" 
                  alt="Chess competition"
                  className="w-full h-full object-cover"
                />
              </motion.div>

              {/* Floating Stat Badge */}
              <motion.div 
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 left-4 sm:left-12 z-30 bg-[#F59E0B] text-white p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] shadow-xl flex items-center gap-3 md:gap-4 border-[3px] md:border-4 border-white"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center">
                  <Trophy className="w-6 h-6 md:w-7 md:h-7 text-white fill-white" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-[1000] leading-none">100%</div>
                  <div className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-80">Success Rate</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* --- RIGHT COLUMN: BRANDED CONTENT --- */}
          <div className="space-y-8 md:space-y-10 order-1 lg:order-2 text-center lg:text-left">
            
            {/* Branded Label */}
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="h-1 w-8 md:w-12 bg-[#2563EB]"></div>
                <span className="text-[#8B5E3C] font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em]">The Academy Story</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[1000] text-[#1A1A1A] leading-[1.1] md:leading-[0.9] uppercase italic tracking-tighter">
                Defining <br className="hidden md:block" />
                <span className="text-[#2563EB]">Excellence</span> In <br className="hidden md:block" />
                <span className="text-[#F59E0B]">Every Move.</span>
              </h2>
            </div>

            {/* Description Text */}
            <div className="space-y-4 md:space-y-6 text-[#4A4A4A] font-bold text-base md:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
              <p>
                At <span className="text-[#2563EB]">Priyarang Chess Academy</span>, we transform 64 squares into a launchpad for strategic thinking. Our mission is to build more than just players; we build problem-solvers and visionaries.
              </p>
              <p className="text-sm md:text-base opacity-80">
                Led by world-class FIDE rated masters, our curriculum is designed to push boundaries, fostering a community where discipline meets creativity at every skill level.
              </p>
            </div>

            {/* Founder Profile Card */}
            <div className="relative group max-w-md mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-[#2563EB]/5 rounded-[2rem] md:rounded-[2.5rem] md:-rotate-1 group-hover:rotate-0 transition-transform"></div>
              <div className="relative bg-white border border-slate-100 p-4 md:p-6 rounded-[2rem] md:rounded-[2.5rem] shadow-xl flex items-center gap-4 md:gap-6 text-left">
                <div className="relative shrink-0">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#2563EB] to-[#F59E0B] rounded-full blur-md opacity-20"></div>
                  <img 
                    src="/gallery21.jpeg" 
                    alt="Founder"
                    className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-[3px] md:border-4 border-white shadow-lg relative z-10"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-[#F59E0B] p-1.5 rounded-full border-2 border-white z-20">
                    <Star className="w-3 h-3 md:w-3.5 md:h-3.5 text-white fill-white" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-[1000] text-[#1A1A1A] uppercase italic leading-tight">Vivek Singh</h4>
                  <p className="text-[8px] md:text-[10px] font-black text-[#8B5E3C] uppercase tracking-widest mt-1 mb-2">Founder & Master Coach</p>
                  <div className="flex items-center gap-2 text-slate-400">
                    <Quote className="w-3 h-3 md:w-3.5 md:h-3.5 fill-slate-200" />
                    <p className="text-[10px] md:text-xs font-bold italic">"Strategy is the art of seeing tomorrow."</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;