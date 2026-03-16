"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Users, Globe, Sparkles, Zap } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";

const students = ["/yassar.png", "/manasa.png", "/nilanjana.png", "/ankita.png"];

// Helper component for counting up numbers
const Counter = ({ end, duration = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const endValue = parseInt(end);
    
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * endValue));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <>{count}</>;
};

export default function HeroSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section className="relative min-h-screen bg-[#F8FBFF] flex items-center pt-35 md:pt-36 pb-12 md:pb-20 overflow-hidden font-sans">
      
      {/* Animated Background Blobs */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] left-[-10%] w-[70%] md:w-[50%] h-[50%] bg-[#EBF2FF] opacity-60 blur-[80px] md:blur-[120px] rounded-full -z-10" 
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], x: [0, -30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-5%] right-[-10%] w-[60%] md:w-[40%] h-[40%] bg-[#FFF7ED] opacity-60 blur-[80px] md:blur-[120px] rounded-full -z-10" 
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1400px] relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* --- LEFT CONTENT --- */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-1">
            
            {/* Playful Badge (Wave removed, static high-vis kept) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 bg-[#EBF2FF] text-[#2563EB] px-4 md:px-5 py-2 rounded-full border-2 border-[#2563EB]/10"
            >
              <Star size={14} className="fill-current" />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">
                World-Class Chess Academy
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[0.95] tracking-tight"
            >
              Master Skills.<br />
              Make Your <span className="text-[#2563EB]">Move</span>
              <motion.span 
                animate={{ rotate: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="inline-block text-[#F59E0B]"
              >!</motion.span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed font-bold mx-auto lg:mx-0"
            >
              We turn screen time into <span className="text-slate-900 underline decoration-[#F59E0B] decoration-4 underline-offset-4">brain power</span>. Join the elite academy where 2,000+ kids learn strategy through play.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 items-center lg:items-start justify-center lg:justify-start"
            >
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={openDemoModal}
                className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-[#2563EB] text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-lg md:text-xl uppercase tracking-wider shadow-[0_8px_0_#1E40AF] hover:shadow-[0_2px_0_#1E40AF] hover:translate-y-[6px] transition-all"
              >
                Book Free Demo
                <Sparkles size={22} className="group-hover:rotate-12 transition-transform" />
              </motion.button>

              <div className="flex items-center gap-4">
                <motion.div 
                  transition={{ staggerChildren: 0.1, delayChildren: 0.5 }}
                  initial="initial"
                  animate="animate"
                  className="flex -space-x-3 md:-space-x-4"
                >
                  {students.map((src, i) => (
                    <motion.div
                      key={i}
                      variants={{
                        initial: { scale: 0, opacity: 0 },
                        animate: { scale: 1, opacity: 1 }
                      }}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-full border-4 border-white overflow-hidden shadow-lg relative"
                    >
                      <Image src={src} alt="Student" fill className="object-cover" />
                    </motion.div>
                  ))}
                </motion.div>
                <div className="text-left">
                  <div className="flex gap-0.5 text-[#F59E0B]">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Loved by 2,000+ Parents</p>
                </div>
              </div>
            </motion.div>

            {/* --- STATS GRID WITH COUNTER --- */}
            <div className="grid grid-cols-3 gap-3 md:gap-4 pt-4 md:pt-8">
              {[
                { icon: <Globe size={20} />, label: "Countries", val: "20" },
                { icon: <ShieldCheck size={20} />, label: "Experts", val: "20" },
                { icon: <Users size={20} />, label: "Kids", val: "2000" },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="bg-white p-3 md:p-4 rounded-2xl md:rounded-3xl border-b-4 border-r-2 border-slate-200 flex flex-col items-center lg:items-start gap-1 shadow-sm"
                >
                   <div className="text-[#2563EB]">{stat.icon}</div>
                   <span className="text-xl md:text-2xl font-black text-slate-900">
                     <Counter end={stat.val} />+
                   </span>
                   <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* --- RIGHT IMAGE SECTION --- */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative order-1 lg:order-2 px-4 md:px-0"
          >
            {/* Main Floating Container */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 p-3 md:p-4 bg-white rounded-[2.5rem] md:rounded-[3rem] border-b-[8px] md:border-b-[12px] border-r-[4px] md:border-r-[6px] border-slate-200 group mx-auto max-w-[450px] lg:max-w-none"
            >
              {/* Added 'overflow-hidden' only to the image wrapper to keep corners but preventing clipping of outer shadow */}
              <div className="rounded-[2rem] md:rounded-[2.5rem] relative aspect-square overflow-visible">
                <Image 
                  src="/heroimage.png" 
                  alt="Chess Master Student"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>
              
              {/* --- SKILLMATE BRANDING TAG --- */}
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute -top-4 -right-2 md:-top-6 md:-right-4 flex flex-col items-end z-20"
              >
                <div className="bg-white px-4 py-2 md:px-5 md:py-3 rounded-2xl shadow-2xl border-2 border-blue-50 flex flex-col items-end">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <motion.div
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      <Zap size={12} className="text-[#2563EB] fill-[#2563EB]" />
                    </motion.div>
                    <span className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest leading-none">
                      Powered by
                    </span>
                  </div>
                  <span className="text-sm md:text-lg font-[1000] text-[#2563EB] uppercase tracking-tighter leading-none">
                    SkillMate™
                  </span>
                </div>
              </motion.div>
            </motion.div>

            {/* Background Spinning Shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#2563EB]/5 rounded-full -z-10 border-2 border-dashed border-[#2563EB]/20 animate-spin-slow" />
          </motion.div>

        </div>
      </div>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 25s linear infinite;
        }
      `}</style>
    </section>
  );
}