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
  CheckCircle2
} from "lucide-react";

const pathwayData = [
  {
    level: "Basic",
    title: "Cognitive Awakening",
    icon: <Brain className="w-6 h-6" />,
    color: "bg-blue-500",
    skills: [
      { life: "Listening Skill", chess: "Instruction & Game Awareness" },
      { life: "Patience & Focus", chess: "Thoughtful Play" },
      { life: "Spatial Awareness", chess: "Board Awareness" },
    ],
  },
  {
    level: "Beginner",
    title: "Decision Discovery",
    icon: <Compass className="w-6 h-6" />,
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
    icon: <Zap className="w-6 h-6" />,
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
    icon: <Lightbulb className="w-6 h-6" />,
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
    icon: <Target className="w-6 h-6" />,
    color: "bg-red-500",
    skills: [
      { life: "Analytical Thinking", chess: "Position Evaluation" },
      { life: "Planning Ability", chess: "Strategic Planning" },
      { life: "Structural Understanding", chess: "Pawn Structure" },
    ],
  },
  {
    level: "Advanced",
    title: "Emotional Mastery",
    icon: <Shield className="w-6 h-6" />,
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
    icon: <Trophy className="w-6 h-6" />,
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
    icon: <Crown className="w-6 h-6" />,
    color: "bg-slate-900",
    skills: [
      { life: "Leadership Mindset", chess: "Mentoring Others" },
      { life: "Self-Correction", chess: "Game Analysis" },
      { life: "Wisdom & Judgment", chess: "Master-Level Decisions" },
    ],
  },
];

export default function GrowthPathway() {
  return (
    <section className="py-20 bg-[#F8FBFF] overflow-hidden font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1400px]">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-[#EBF2FF] text-[#2563EB] px-5 py-2 rounded-full border-2 border-[#2563EB]/10 mb-6"
          >
            <span className="text-xs font-black uppercase tracking-widest">The SkillMate™ Method</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight"
          >
            Your <span className="text-[#2563EB]">Growth</span> Pathway<span className="text-[#F59E0B]">.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 font-bold mt-4 max-w-2xl mx-auto text-lg"
          >
            We don&apos;t just teach chess moves; we build life skills. Watch your child progress through 8 levels of cognitive and emotional excellence.
          </motion.p>
        </div>

        {/* Pathway Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {pathwayData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card Container */}
              <div className="h-full bg-white rounded-[2rem] p-6 md:p-8 border-b-[8px] border-r-[4px] border-slate-200 transition-all duration-300 hover:translate-y-[-4px] hover:border-b-[12px] flex flex-col">
                
                {/* Level Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-lg text-white ${item.color}`}>
                    {item.level}
                  </span>
                  <div className="text-slate-300 group-hover:text-[#2563EB] transition-colors">
                    {item.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-black text-slate-900 leading-tight mb-6">
                  {item.title}
                </h3>

                {/* Skill List */}
                <div className="space-y-4 flex-grow">
                  {item.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-1">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-[#2563EB] mt-0.5 shrink-0" />
                        <span className="text-sm font-black text-slate-800 leading-snug">
                          {skill.life}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider pl-6">
                        via {skill.chess}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Step Indicator (Mobile/Tablet only) */}
                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-slate-300">
                  <span className="font-black text-2xl italic opacity-20">0{index + 1}</span>
                  {index !== pathwayData.length - 1 && (
                    <ChevronRight className="hidden lg:block group-hover:translate-x-2 transition-transform text-[#F59E0B]" />
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA or Note */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           className="mt-20 p-8 bg-[#2563EB] rounded-[2.5rem] border-b-[8px] border-r-[4px] border-[#1E40AF] text-center text-white"
        >
          <p className="text-xl md:text-2xl font-black uppercase tracking-wider">
            Ready to start the journey? ♟️
          </p>
          <p className="text-blue-100 font-bold mt-2">Every Grandmaster started with Level 1: Cognitive Awakening.</p>
        </motion.div>
      </div>
    </section>
  );
}