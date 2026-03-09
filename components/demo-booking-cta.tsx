"use client";

import React from "react";
import { motion } from "framer-motion";
import { Play, Trophy, Star } from "lucide-react";
// 1. Import the hook
import { useDemoModal } from "@/context/DemoContext"; 

export default function CompactPriyarangCTA() {
  // 2. Initialize the hook
  const { openDemoModal } = useDemoModal();

  return (
    <section className="py-12 md:py-20 px-4 sm:px-6 bg-[#FDF6E9] font-sans overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-[#1A1A1A] border-[3px] md:border-[4px] border-black rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-12 shadow-[8px_8px_0px_0px_#EA580C] md:shadow-[12px_12px_0px_0px_#EA580C] overflow-visible"
        >
          {/* Subtle Background Icon */}
          <Trophy className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 w-48 h-48 md:w-64 md:h-64 -z-0 hidden md:block" />

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
            
            {/* LEFT: TEXT & ACTION */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F59E0B] border-2 border-black rounded-lg -rotate-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <Star size={14} className="text-black fill-current" />
                <span className="text-[9px] md:text-[10px] font-[1000] uppercase tracking-widest text-black">Enrollment Open</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[1000] text-white leading-[1] md:leading-[0.9] uppercase italic tracking-tighter">
                READY TO <span className="text-[#F59E0B]">WIN</span> <br />
                EVERY GAME?
              </h2>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                
                {/* 3. Changed Link to Button and added onClick */}
                <button
                  onClick={openDemoModal}
                  className="w-full sm:w-auto group relative px-8 py-5 bg-[#F59E0B] border-[3px] md:border-4 border-black text-white font-[1000] uppercase tracking-widest text-base md:text-lg rounded-xl shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-3 active:scale-95"
                >
                  BOOK FREE DEMO
                  <Play size={20} fill="white" className="group-hover:scale-110 transition-transform" />
                </button>
                
                <div className="text-center sm:text-left">
                  <p className="text-white font-black text-xl md:text-2xl leading-none">2,000+</p>
                  <p className="text-[#F59E0B] font-bold text-[9px] uppercase tracking-[0.2em] mt-1">Happy Students</p>
                </div>
              </div>
            </div>

            {/* RIGHT: THE 3D CHESSBOARD */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end mt-4 lg:mt-0">
              <motion.div 
                style={{ perspective: "1200px" }}
                className="relative w-full max-w-[280px] md:max-w-[320px]"
              >
                <motion.div
                  initial={{ rotateY: -15, rotateX: 10 }}
                  whileInView={{ rotateY: -5, rotateX: 5 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="relative z-10 rounded-2xl overflow-hidden"
                >
                  <img 
                    src="/board.png" 
                    alt="Chessboard"
                    className="w-full h-auto object-contain"
                  />
                  
                  <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-sm px-2 py-1 rounded text-[7px] font-bold text-white uppercase tracking-tighter border border-white/20">
                    Priyarang Academy
                  </div>
                </motion.div>

                {/* Ground Shadow for Depth */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[90%] h-6 md:h-8 bg-black/50 blur-xl rounded-full -z-10" />
                
                {/* Floating Trophy Badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -left-4 md:-top-6 md:-left-6 bg-[#F59E0B] border-[2px] md:border-[3px] border-black p-2.5 md:p-3 rounded-xl shadow-lg z-20"
                >
                  <Trophy className="w-5 h-5 md:w-6 md:h-6 text-black" />
                </motion.div>
              </motion.div>
            </div>

          </div>

          {/* Decorative Corner Accents */}
          <div className="absolute top-0 right-0 w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#F59E0B]/20 to-transparent rounded-bl-full pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}