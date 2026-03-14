"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Trophy, Medal, Star, Rocket, Sparkles, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useDemoModal } from "@/context/DemoContext"; 
const students = [
  "/yassar.png",
  "/manasa.png",
  "/nilanjana.png",
  "/ankita.png",
];


export default function AchievementPageContent() {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="py-12 md:py-20 bg-[#F8FBFF] font-sans overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white border-2 border-slate-100 px-3 md:px-4 py-1.5 md:py-2 rounded-xl md:rounded-2xl mb-4 shadow-sm"
          >
            <Trophy className="w-4 h-4 md:w-5 md:h-5 text-[#F59E0B]" />
            <span className="text-[#2563EB] font-black text-[9px] md:text-[10px] uppercase tracking-widest">The Victory Vault</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 leading-tight">
            Our Hall of <span className="text-[#2563EB]">Champions</span>
          </h2>
          <p className="text-slate-500 font-bold mt-3 md:mt-4 text-sm md:text-lg px-4">Celebrating every checkmate and every milestone.</p>
        </div>

        {/* --- BENTO GRID ACHIEVEMENTS --- */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 mb-16 md:mb-20">
          
          {/* Card 1: Major Win */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="md:col-span-12 lg:col-span-8 bg-[#2563EB] rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-12 relative overflow-hidden group border-b-[8px] md:border-b-[12px] border-r-[4px] md:border-r-[6px] border-[#1E40AF] min-h-[350px] md:min-h-[400px]"
          >
            <div className="relative z-10 h-full flex flex-col justify-between text-white">
              <div className="space-y-4">
                <div className="bg-white/20 backdrop-blur-md w-fit px-3 py-1.5 rounded-lg md:rounded-xl text-[9px] md:text-[10px] font-black uppercase tracking-widest border border-white/10">
                  Top Performance 🌟
                </div>
                <h3 className="text-3xl sm:text-4xl md:text-5xl font-black leading-[1.1] md:leading-none">
                  Academy <br /> <span className="text-[#F59E0B]">Championship</span>
                </h3>
                <p className="text-blue-100 font-bold max-w-sm text-sm md:text-base leading-relaxed">
                  Our students consistently rank in the top 1% of regional tournaments, bringing home more than just trophies—they bring home confidence.
                </p>
              </div>
              <div className="flex gap-2 mt-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-white/30 bg-white/10 flex items-center justify-center">
                    <Medal className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                ))}
              </div>
            </div>
            {/* Background Graphic */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#1E40AF]/50 to-transparent pointer-events-none" />
            <Trophy className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-48 h-48 md:w-64 md:h-64 text-white/10 -rotate-12" />
          </motion.div>

          {/* Card 2: Rating Growth */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="md:col-span-6 lg:col-span-4 bg-[#F59E0B] rounded-[2rem] md:rounded-[3rem] p-6 md:p-8 border-b-[8px] md:border-b-[12px] border-r-[4px] md:border-r-[6px] border-[#B45309] relative flex flex-col justify-between min-h-[200px] md:min-h-auto"
          >
            <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-xl">
              📈
            </div>
            <div className="text-white mt-4">
              <h4 className="text-3xl md:text-4xl font-black leading-none mb-2">3000+</h4>
              <p className="font-bold text-[#78350F] text-[10px] md:text-xs uppercase tracking-widest leading-tight">
                Rating Points<br/>Gained This Year
              </p>
            </div>
            <div className="h-2 w-full bg-white/20 rounded-full mt-4 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }} 
                  whileInView={{ width: '80%' }} 
                  viewport={{ once: true }}
                  className="h-full bg-white" 
                />
            </div>
          </motion.div>

          {/* Card 3: Global Reach */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="md:col-span-6 lg:col-span-5 bg-slate-900 rounded-[2rem] md:rounded-[3rem] p-6 md:p-8 border-b-[8px] md:border-b-[12px] border-r-[4px] md:border-r-[6px] border-slate-700 flex flex-col justify-between min-h-[220px] md:min-h-[250px]"
          >
             <div className="flex justify-between items-start">
  <div className="text-white">
    <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Global Impact</p>
    <div className="flex items-baseline gap-2">
      <h4 className="text-4xl md:text-5xl font-black">20+</h4>
      <span className="text-sm md:text-lg font-black uppercase tracking-tighter text-blue-200">Countries</span>
    </div>
  </div>
  <span className="text-3xl md:text-4xl">🌍</span>
</div>
             <p className="text-slate-400 font-bold text-xs md:text-sm mt-4">
               From beginners to future masters across 20+ countries learning the royal game.
             </p>
          </motion.div>

          {/* Card 4: Student Spotlight */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="md:col-span-12 lg:col-span-7 bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-8 border-b-[8px] md:border-b-[12px] border-r-[4px] md:border-r-[6px] border-slate-200 flex flex-col sm:flex-row items-center sm:justify-between gap-6"
          >
            <div className="space-y-4 text-center sm:text-left">
               <h4 className="text-xl md:text-2xl font-black text-slate-900 leading-none">Student<br/><span className="text-[#2563EB]">Spotlight</span></h4>
               <div className="flex -space-x-3 justify-center sm:justify-start">
  {students.map((src, i) => (
    <div
      key={i}
      className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white bg-slate-100 overflow-hidden shadow-md"
    >
      <Image
        src={src}
        alt="Student"
        width={48}
        height={48}
        className="object-cover w-full h-full"
      />
    </div>
  ))}
</div>
            </div>
            <div className="flex flex-col items-center sm:items-end gap-2 text-center sm:text-right">
                <div className="bg-[#EBF2FF] text-[#2563EB] px-3 md:px-4 py-2 rounded-lg md:rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest">
                  Active Community
                </div>
                <p className="text-slate-400 font-bold text-[10px] md:text-[11px]">2,000+ Students Strong</p>
            </div>
          </motion.div>
        </div>

        {/* --- COMPACT CTA --- */}
       <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 md:p-12 border-b-[6px] md:border-b-[8px] border-r-[3px] md:border-r-[4px] border-slate-200 text-center overflow-hidden group"
    >
      {/* Decorative Sparks */}
      <Sparkles className="absolute top-4 left-4 md:top-6 md:left-6 text-[#F59E0B] opacity-20 group-hover:rotate-12 transition-transform w-8 h-8 md:w-10 md:h-10" />
      <Sparkles className="absolute bottom-4 right-4 md:bottom-6 md:right-6 text-[#2563EB] opacity-20 group-hover:-rotate-12 transition-transform w-8 h-8 md:w-10 md:h-10" />

      <div className="relative z-10 max-w-2xl mx-auto space-y-4 md:space-y-6">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight">
          Ready to Write Your <br />
          <span className="text-[#2563EB]">Success Story?</span>
        </h3>
        <p className="text-slate-500 font-bold text-sm md:text-base">
          Join the academy and take your first step toward becoming a chess legend.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {/* 3. Changed from Link to button + added onClick */}
          <button
            onClick={openDemoModal}
            className="flex items-center justify-center gap-2 px-8 md:px-10 py-4 md:py-5 bg-[#2563EB] text-white rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest shadow-[0_5px_0_#1E40AF] md:shadow-[0_6px_0_#1E40AF] hover:translate-y-[2px] md:hover:translate-y-[4px] active:translate-y-[6px] active:shadow-none transition-all w-full sm:w-auto"
          >
            Book a Free Demo
            <Rocket className="w-4 h-4 md:w-[18px] md:h-[18px]" />
          </button>

          <Link
            href="/courses"
            className="flex items-center justify-center gap-2 px-8 md:px-10 py-4 md:py-5 bg-white text-slate-900 border-2 border-slate-200 rounded-xl md:rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest hover:border-slate-900 transition-all w-full sm:w-auto"
          >
            View Courses
            <ChevronRight className="w-4 h-4 md:w-[18px] md:h-[18px]" />
          </Link>
        </div>
      </div>
    </motion.div>

      </div>
    </section>
  );
}