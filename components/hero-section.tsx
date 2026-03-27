"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, ShieldCheck, Users, Globe, Sparkles, Zap } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";
import { useJoinModal } from "@/src/context/JoinContext";

const students = ["/yassar.png", "/manasa.png", "/nilanjana.png", "/ankita.png"];

const Counter = ({ end, duration = 2 }: { end: string; duration?: number }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTime: number | null = null;
    const endValue = parseInt(end);
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      setCount(Math.floor(progress * endValue));
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);
  return <>{count}</>;
};

export default function HeroSection() {
  const { openDemoModal } = useDemoModal();
  const { openJoinModal } = useJoinModal();

  // --- BRAIN POWER ANIMATION SETTINGS ---
  const bpText = "brain power";
  const bpLetters = bpText.split("");

  const containerVariants = {
    animate: { transition: { staggerChildren: 0.1 } },
  };

  const letterVariants = {
    initial: { color: "#F97316" }, // Updated to Orange
    animate: {
      color: ["#F97316", "#EA580C", "#FDBA74", "#EA580C", "#F97316"], // Updated to Orange sequence
      transition: {
        duration: 1.2,
        repeat: Infinity,
        repeatDelay: 2,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="relative min-h-screen bg-[#F8FBFF] flex items-center pt-29 md:pt-40 pb-12 md:pb-20 overflow-hidden font-sans">
      
      {/* Animated Background Blobs */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], x: [0, 20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] left-[-10%] w-[70%] md:w-[50%] h-[50%] bg-[#EBF2FF] opacity-60 blur-[80px] md:blur-[120px] rounded-full -z-10" 
      />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1400px] relative">
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          
          {/* --- IMAGE SECTION --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-5 relative order-1 lg:order-2 flex justify-center lg:block"
          >
            <motion.div 
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-10 p-1.5 md:p-4 bg-white rounded-[1.2rem] md:rounded-[3rem] border-b-[3px] md:border-b-[12px] border-r-[1.5px] md:border-r-[6px] border-slate-200 w-65 h-65 md:w-full md:h-auto md:aspect-square"
            >
              <div className="rounded-[1rem] md:rounded-[2.5rem] relative w-full h-full overflow-hidden">
                <Image 
                  src="/heroimage.png" 
                  alt="Chess Master Student"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* JOIN NOW BUTTON */}
              <motion.button
                whileHover={{ x: -5 }}
                onClick={openJoinModal}
                className="absolute -left-8 md:-left-8 top-7 md:top-4 -translate-y-1/2 z-30 bg-[#2563EB] text-white px-4 py-3 md:px-7 md:py-4 rounded-xl md:rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 group"
              >
                <span className="text-[10px] md:text-lg font-[1000] uppercase italic tracking-tighter">
                  Join Now
                </span>
                <Sparkles size={16} className="md:w-5 md:h-5 group-hover:rotate-12 transition-transform" />
              </motion.button>
              
              {/* Branding Tag */}
              <div className="absolute -top-1.5 -right-7 md:-top-6 md:-right-4 flex flex-col items-end z-20 scale-[0.65] md:scale-100 origin-bottom-right">
                <div className="bg-white px-3 py-1.5 md:px-5 md:py-3 rounded-xl md:rounded-2xl shadow-xl border-2 border-blue-50">
                  <div className="flex items-center gap-1">
                    <Zap size={10} className="text-[#2563EB] fill-[#2563EB]" />
                    <span className="text-[8px] md:text-xs font-black text-slate-400 uppercase tracking-widest">Powered by</span>
                  </div>
                  <span className="text-xs md:text-lg font-[1000] text-[#2563EB] uppercase tracking-tighter">SkillMate™</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* --- TEXT CONTENT --- */}
          <div className="lg:col-span-7 space-y-2 md:space-y-8 text-center lg:text-left order-2 lg:order-1">
            
            <motion.div 
              className="inline-flex items-center gap-2 bg-[#EBF2FF] text-[#2563EB] px-3 py-1 rounded-full border-2 border-[#2563EB]/10"
            >
              <Star size={10} className="fill-current" />
              <span className="text-[9px] md:text-xs font-black uppercase tracking-widest">World-Class Chess Academy</span>
            </motion.div>

            <motion.h1 
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] md:leading-[0.95] tracking-tight"
            >
              Master Skills.<br className="hidden md:block" />{" "}
              Make Your <span className="text-[#2563EB]">Move</span>
              <span className="text-[#F59E0B]">!</span>
            </motion.h1>

            <div className="text-sm md:text-xl text-slate-600 max-w-xl font-bold mx-auto lg:mx-0 leading-snug md:leading-relaxed">
              We turn screen time into{" "}
              <motion.span 
                variants={containerVariants} 
                initial="initial" 
                animate="animate"
                className="inline-flex"
              >
                {bpLetters.map((char, index) => (
                  <motion.span
                    key={index}
                    variants={letterVariants}
                    style={{ 
                      marginRight: char === " " ? "0.3em" : "0",
                      fontWeight: "900" // Optional: makes the orange text pop more
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </motion.span>
              . Join 2,000+ kids learning strategy through play.
            </div>

            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 items-center lg:items-start">
              <button 
                onClick={openDemoModal}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#2563EB] text-white px-6 py-3.5 md:px-10 md:py-5 rounded-xl md:rounded-2xl font-black text-sm md:text-xl uppercase tracking-wider shadow-[0_5px_0_#1E40AF] md:shadow-[0_8px_0_#1E40AF] active:translate-y-[3px] active:shadow-none transition-all group"
              >
                Book Free Demo
                <Sparkles size={16} className="md:w-5 md:h-5 group-hover:rotate-12 transition-transform" />
              </button>

              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2 md:-space-x-4">
                  {students.map((src, i) => (
                    <div key={i} className="w-7 h-7 md:w-12 md:h-12 rounded-full border-2 md:border-4 border-white overflow-hidden shadow-lg relative">
                      <Image src={src} alt="Student" fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <div className="flex gap-0.5 text-[#F59E0B]">
                    {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                  </div>
                  <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase">Loved by 2,000+ Parents</p>
                </div>
              </div>
            </div>

            {/* --- STATS GRID --- */}
            <div className="grid grid-cols-3 gap-2 md:gap-4 pt-1 md:pt-4">
              {[
                { icon: <Globe size={14} />, label: "Countries", val: "20" },
                { icon: <ShieldCheck size={14} />, label: "Experts", val: "20" },
                { icon: <Users size={14} />, label: "Kids", val: "2000" },
              ].map((stat, i) => (
                <div key={i} className="bg-white p-2 md:p-4 rounded-xl md:rounded-3xl border-b-2 md:border-b-4 border-r border-slate-200 flex flex-col items-center lg:items-start shadow-sm">
                   <div className="text-[#2563EB] mb-0.5 md:mb-1">{stat.icon}</div>
                   <span className="text-sm md:text-2xl font-black text-slate-900 leading-none"><Counter end={stat.val} />+</span>
                   <p className="text-[7px] md:text-[10px] font-black text-slate-400 uppercase tracking-tighter md:tracking-widest mt-1">
                    {stat.label}
                   </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}