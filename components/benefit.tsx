"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ChevronRight, 
  Brain, 
  Lightbulb, 
  Target, 
  Zap, 
  Shield, 
  Trophy, 
  Crown, 
  Compass,
  CheckCircle2,
  BookOpen,
  ArrowUpRight
} from "lucide-react";
import Link from "next/link";

const pathwayData = [
  {
    level: "Basic",
    title: "Cognitive Awakening",
    icon: <Brain className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-blue-500",
    skills: [
      { life: "Listening Skill", chess: "Instruction & Awareness" },
      { life: "Patience & Focus", chess: "Thoughtful Play" },
      { life: "Spatial Awareness", chess: "Board Awareness" },
    ],
  },
  {
    level: "Beginner",
    title: "Decision Discovery",
    icon: <Compass className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-orange-500",
    skills: [
      { life: "Decision Awareness", chess: "Move Selection" },
      { life: "Responsibility", chess: "Move Commitment" },
      { life: "Risk Awareness", chess: "Threat Detection" },
    ],
  },
  {
    level: "Novice",
    title: "Pattern Intelligence",
    icon: <Zap className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-purple-500",
    skills: [
      { life: "Pattern Recognition", chess: "Tactical Motifs" },
      { life: "Teamwork", chess: "Piece Coordination" },
      { life: "Logical Thinking", chess: "Basic Calculation" },
    ],
  },
  {
    level: "Transitional",
    title: "Thoughtful Play",
    icon: <Lightbulb className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-emerald-500",
    skills: [
      { life: "Thinking Before Acting", chess: "Move Reflection" },
      { life: "Error Prevention", chess: "Blunder Checking" },
      { life: "Option Evaluation", chess: "Candidate Moves" },
    ],
  },
  {
    level: "Intermediate",
    title: "Strategic Thinking",
    icon: <Target className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-red-500",
    skills: [
      { life: "Analytical Thinking", chess: "Position Evaluation" },
      { life: "Planning Ability", chess: "Strategic Planning" },
      { life: "Structural Awareness", chess: "Pawn Structure" },
    ],
  },
  {
    level: "Advanced",
    title: "Emotional Mastery",
    icon: <Shield className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-indigo-500",
    skills: [
      { life: "Emotional Control", chess: "Competitive Play" },
      { life: "Resilience", chess: "Difficult Positions" },
      { life: "Psychological Balance", chess: "Game Pressure" },
    ],
  },
  {
    level: "Expert",
    title: "Competitive Excellence",
    icon: <Trophy className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-amber-500",
    skills: [
      { life: "Time Management", chess: "Clock Management" },
      { life: "Practical Decisions", chess: "Real Game Situations" },
      { life: "Adaptability", chess: "Changing Positions" },
    ],
  },
  {
    level: "Master",
    title: "Reflective Improvement",
    icon: <Crown className="w-5 h-5 md:w-6 md:h-6" />,
    color: "bg-slate-900",
    skills: [
      { life: "Leadership Mindset", chess: "Mentoring Others" },
      { life: "Self-Correction", chess: "Game Analysis" },
      { life: "Wisdom & Judgment", chess: "Master Decisions" },
    ],
  },
];

export default function GrowthPathway() {
  return (
    <section className="py-12 md:py-20 bg-[#F8FBFF] overflow-hidden font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1400px]">
        
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#EBF2FF] text-[#2563EB] px-4 py-1.5 rounded-full border-2 border-[#2563EB]/10 mb-4"
          >
            <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">The SkillMate™ Method</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight"
          >
            Your <span className="text-[#2563EB]">Growth</span> Pathway<span className="text-[#F59E0B]">.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-bold mt-3 max-w-2xl mx-auto text-sm md:text-lg"
          >
            We don&apos;t just teach chess moves; we build life skills. Watch your child progress through 8 levels of excellence.
          </motion.p>
        </div>

        {/* Pathway Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {pathwayData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 4) * 0.1 }}
              className="h-full"
            >
              {/* Card Container - Removed extra padding and stretch */}
              <div className="bg-white rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-6 border-b-[6px] md:border-b-[8px] border-r-[3px] md:border-r-[4px] border-slate-200 transition-all duration-300 hover:translate-y-[-4px] flex flex-col h-fit">
                
                {/* Level Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] px-2.5 py-1 rounded-lg text-white ${item.color}`}>
                    {item.level}
                  </span>
                  <div className="text-slate-300 group-hover:text-[#2563EB] transition-colors shrink-0">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base md:text-lg font-black text-slate-900 leading-tight mb-4">
                  {item.title}
                </h3>

                {/* Skill List - Space optimized */}
                <div className="space-y-3">
                  {item.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-0.5">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 size={13} className="text-[#2563EB] mt-0.5 shrink-0" />
                        <span className="text-[11px] md:text-xs font-black text-slate-800 leading-tight">
                          {skill.life}
                        </span>
                      </div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight pl-5 leading-tight">
                        via {skill.chess}
                      </p>
                    </div>
                  ))}
                </div>

              
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="mt-6 md:mt-8 p-8 md:p-10 bg-white border-2 border-slate-100 rounded-[2.5rem] md:rounded-[3rem] text-center shadow-xl shadow-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
>
  {/* Left Section: Text */}
  <div className="text-center md:text-left relative z-10">
    <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
        <div className="bg-blue-50 p-2 rounded-lg">
            <BookOpen size={20} className="text-[#2563EB]" />
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2563EB]">For Partners</span>
    </div>
    
    <h3 className="text-2xl md:text-3xl font-[1000] text-slate-900 uppercase tracking-tighter leading-none italic">
      Want to start an <span className="text-[#2563EB]">Academy?</span>
    </h3>
    <p className="text-slate-500 font-bold text-sm md:text-base mt-2">
      Save years of planning. Get our professionally ready-to-use curriculum.
    </p>
  </div>

  {/* Right Section: Button */}
  <div className="shrink-0 relative z-10">
    <Link
      href="/contact"
      className="inline-flex items-center gap-3 px-8 py-4 bg-[#2563EB] text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] rounded-2xl shadow-[0_6px_0_#1E40AF] hover:shadow-[0_3px_0_#1E40AF] hover:translate-y-[3px] active:shadow-none transition-all duration-200"
    >
      Buy Our Curriculum
      <ArrowUpRight size={18} strokeWidth={3} />
    </Link>
  </div>

  {/* Subtle Background Pattern */}
  <div className="absolute -bottom-6 -left-6 opacity-[0.03] pointer-events-none">
     <BookOpen size={120} strokeWidth={1} />
  </div>
</motion.div>

        {/* Bottom CTA Section */}
        <motion.div
  initial={{ opacity: 0, scale: 0.98 }}
  whileInView={{ opacity: 1, scale: 1 }}
  viewport={{ once: true }}
  className="mt-12 md:mt-16 p-8 md:p-12 bg-[#2563EB] rounded-[2.5rem] md:rounded-[3rem] text-center text-white relative overflow-hidden shadow-2xl shadow-blue-200"
>
  {/* Subtle Background Decoration */}
  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none" />

  <p className="text-xl md:text-2xl font-[1000] uppercase tracking-wider mb-2">
    Ready to start the journey? ♟️
  </p>

  <p className="text-blue-100 text-sm md:text-base font-bold opacity-90 px-4 max-w-xl mx-auto">
    Every Grandmaster started with Level 1: Cognitive Awakening.
  </p>

  {/* --- JOIN NOW BUTTON --- */}
  <div className="mt-8">
    <Link
      href="/contact"
      className="inline-flex items-center gap-3 px-10 py-4 bg-[#f59e0b] text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] rounded-2xl shadow-[0_6px_0_#b45309] hover:shadow-[0_3px_0_#b45309] hover:translate-y-[3px] active:shadow-none transition-all duration-200"
    >
      Join Now
      <ChevronRight size={18} strokeWidth={3} />
    </Link>
  </div>
</motion.div>
      </div>
    </section>
  );
}