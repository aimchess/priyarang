"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Zap, Brain, Trophy, Rocket, Target, Sparkles } from "lucide-react";
import Link from "next/link";

const perks = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Gamified Quest",
    desc: "Boring lessons? No way! Every class is an epic quest with levels.",
    color: "bg-amber-100 text-amber-600",
    border: "border-amber-200"
  },
  {
    icon: <Brain className="w-5 h-5" />,
    title: "IQ Level Up",
    desc: "Boost focus and logic with our science-backed curriculum.",
    color: "bg-blue-100 text-blue-600",
    border: "border-blue-200"
  },
  {
    icon: <Trophy className="w-5 h-5" />,
    title: "Pro Mentors",
    desc: "FIDE experts who actually know how to make kids laugh.",
    color: "bg-emerald-100 text-emerald-600",
    border: "border-emerald-200"
  },
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "Small Batches",
    desc: "We keep our batches small to ensure every student receives personalized attention & guidance.",
    color: "bg-purple-100 text-purple-600",
    border: "border-purple-200"
  }
];

export default function WhyDifferentCompact() {
  // --- INTERNAL LIGHT SWEEP (COLOR ONLY, NO GLOW) ---
  const badgeText = "Why PriyaRang?".split("");

  const containerVariants = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const letterVariants = {
    initial: { 
      color: "#1E3A8A", // Base Deep Blue
    },
    animate: {
      // Light moves strictly through color transitions
      color: ["#1E3A8A", "#2563EB", "#93C5FD", "#2563EB", "#1E3A8A"],
      transition: {
        duration: 1.2,
        repeat: Infinity,
        repeatDelay: 2,
        ease: "easeInOut",
      },
    },
  };

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-[#F8FBFF] font-sans overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        <div className="grid lg:grid-cols-11 gap-10 lg:gap-16 items-center">
          
          {/* --- CONTENT AREA --- */}
          <div className="lg:col-span-6 space-y-6 md:space-y-8 order-1 lg:order-2">
            <div className="space-y-3 text-center lg:text-left">
              
              {/* --- ANIMATED BADGE (STRICT INTERNAL ANIMATION) --- */}
              <div className="inline-flex items-center gap-2 bg-[#EBF2FF] px-3 py-1 rounded-full border border-blue-100">
                <Target size={14} className="text-[#2563EB]" />
                <motion.div 
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  className="flex"
                >
                  {badgeText.map((char, index) => (
                    <motion.span
                      key={index}
                      variants={letterVariants}
                      className="font-black text-[10px] uppercase tracking-widest inline-block"
                      style={{ 
                        marginRight: char === " " ? "0.3rem" : "0.01rem",
                        // Explicitly removing any shadow/glow
                        textShadow: "none" 
                      }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
                Not Just a Class.<br className="hidden sm:block" /> It's a <span className="text-[#2563EB]">Superpower.</span>
              </h2>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {perks.map((perk, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -5 }}
                  className={`p-4 md:p-5 rounded-2xl md:rounded-3xl bg-white border-b-4 border-r-2 border-slate-200 hover:${perk.border} transition-all group shadow-sm`}
                >
                  <div className={`w-10 h-10 ${perk.color} rounded-xl flex items-center justify-center mb-3 group-hover:rotate-12 transition-transform`}>
                    {perk.icon}
                  </div>
                  <h4 className="text-base font-black text-slate-900 mb-1">{perk.title}</h4>
                  <p className="text-slate-500 text-[11px] md:text-xs font-bold leading-snug">
                    {perk.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Quick CTA */}
            <div className="pt-2 flex justify-center lg:justify-start">
              <Link
                href="/contact"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#2563EB] text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-[0_5px_0_#1E40AF] hover:shadow-[0_2px_0_#1E40AF] hover:translate-y-[3px] active:translate-y-[5px] active:shadow-none transition-all"
              >
                Join the Academy
                <Rocket size={16} />
              </Link>
            </div>
          </div>

          {/* --- IMAGE AREA --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative order-2 lg:order-1 px-2 md:px-0"
          >
            <div className="relative rounded-[2rem] md:rounded-[2.5rem] border-[6px] md:border-[8px] border-white overflow-hidden shadow-2xl lg:rotate-[-1deg] mx-auto max-w-[450px] lg:max-w-none aspect-square lg:aspect-[6/5]">
              <Image 
                src="/tour.jpg" 
                alt="Why PriyaRang"
                fill
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-slate-900 text-white px-3 md:px-4 py-2 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest shadow-xl">
                The Academy Experience ⚡
              </div>
            </div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-2 md:-top-6 md:-right-6 bg-white p-3 md:p-4 rounded-2xl md:rounded-3xl shadow-xl border-2 border-slate-50 flex items-center gap-2 md:gap-3"
            >
              <div className="w-8 h-8 md:w-10 md:h-10 bg-[#F59E0B] rounded-lg md:rounded-xl flex items-center justify-center text-white text-base md:text-xl">
                🚀
              </div>
              <p className="font-black text-slate-900 text-[10px] md:text-xs leading-none">
                10x Faster<br/><span className="text-[#2563EB]">Results</span>
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}