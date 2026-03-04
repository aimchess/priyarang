"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, Star, Sparkles, Trophy } from 'lucide-react';

const courses = [
  {
    title: "Pawn's First Step",
    level: "Level 1",
    image: "/pawn.png",
    theme: {
      bg: "bg-[#FFFFFF]",
      text: "text-[#2563EB]",
      btn: "bg-[#2563EB]",
      btnShadow: "shadow-[0_6px_0_#1E40AF]",
      accent: "bg-[#2563EB]/10",
      border: "hover:border-[#2563EB]"
    },
    points: ["Introduction to Chess", "How pieces move", "Attack & Defense", "The Board Vision", "Fun Chess Rules"],
  },
  {
    title: "The Brave Knight",
    level: "Level 2",
    image: "/knigh1.png",
    theme: {
      bg: "bg-[#FFFFFF]",
      text: "text-[#D97706]",
      btn: "bg-[#F59E0B]",
      btnShadow: "shadow-[0_6px_0_#B45309]",
      accent: "bg-[#F59E0B]/10",
      border: "hover:border-[#F59E0B]"
    },
    points: ["Smart Trading", "Safe vs Unsafe", "Tom & Jerry Games", "Protect your pieces", "Winning the Knight"],
  },
  {
    title: "The Rook's Castle",
    level: "Level 3",
    image: "/rukh.png",
    theme: {
      bg: "bg-[#FFFFFF]",
      text: "text-[#16A34A]",
      btn: "bg-[#10B981]",
      btnShadow: "shadow-[0_6px_0_#047857]",
      accent: "bg-[#10B981]/10",
      border: "hover:border-[#10B981]"
    },
    points: ["Checkmate Puzzles", "The Ladder Mate", "Fork, Pin & Skewer", "Hidden Attacks", "Speed Puzzle Races"],
  },
  {
    title: "The Queen's Crown",
    level: "Level 4",
    image: "/queen.png",
    theme: {
      bg: "bg-[#FFFFFF]",
      text: "text-[#7C3AED]",
      btn: "bg-[#8B5CF6]",
      btnShadow: "shadow-[0_6px_0_#6D28D9]",
      accent: "bg-[#8B5CF6]/10",
      border: "hover:border-[#8B5CF6]"
    },
    points: ["Avoiding Stalemate", "Pawn Promotion", "Castling Secrets", "Master Defense", "Win like a Pro"],
  }
];

export default function CourseSection() {
  return (
    <section className="bg-[#F8FBFF] py-12 md:py-24 px-4 sm:px-6 font-sans overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-12 md:mb-20">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-white border-2 border-slate-100 text-slate-600 px-4 md:px-5 py-2 rounded-full mb-4 md:mb-6 shadow-sm"
          >
            <Trophy size={16} className="text-[#F59E0B]" />
            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em]">Our Learning Path</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-[1000] text-slate-900 leading-tight md:leading-none">
            Choose Your <span className="text-[#2563EB]">Level</span>
            <span className="text-[#F59E0B]">!</span>
          </h2>
          <p className="text-slate-500 font-bold mt-4 md:mt-6 text-base md:text-lg max-w-2xl mx-auto">
            From first moves to grandmaster strategies, we make chess the most fun game on the planet!
          </p>
        </div>

        {/* --- COURSE CARDS --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -12 }}
              className={`flex flex-col h-full bg-white rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-8 border-b-[8px] md:border-b-[10px] border-r-[3px] md:border-r-[4px] border-slate-200 ${course.theme.border} transition-all duration-300 relative group`}
            >
              {/* Level Badge */}
              <div className={`absolute top-4 right-4 md:top-6 md:right-6 ${course.theme.btn} text-white text-[9px] md:text-[10px] font-black px-3 md:px-4 py-1.5 rounded-full shadow-lg z-10 uppercase tracking-widest`}>
                {course.level}
              </div>

              {/* Piece Background Circle & Image */}
              <div className={`h-40 md:h-48 flex items-center justify-center mb-6 md:mb-8 ${course.theme.bg} rounded-[2rem] md:rounded-[2.5rem] relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
                <div className="relative w-40 h-40 md:w-56 md:h-56 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                    <Image 
                      src={course.image} 
                      alt={course.title}
                      fill
                      className="object-contain"
                    />
                </div>
              </div>

              {/* Content Area */}
              <div className="flex flex-col flex-grow">
                <h3 className="text-xl md:text-2xl font-black text-slate-900 leading-[1.1] mb-4 md:mb-6 min-h-[auto] md:min-h-[3.5rem]">
                  {course.title}
                </h3>
                
                <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8 flex-grow">
                  {course.points.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3">
                      <div className={`mt-1 w-5 h-5 ${course.theme.accent} rounded-full flex items-center justify-center shrink-0`}>
                        <Check size={10} className={`${course.theme.text} stroke-[4px]`} />
                      </div>
                      <span className="text-slate-600 text-sm font-bold leading-tight">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Themed Button */}
                <button className={`w-full flex items-center justify-center gap-2 py-3.5 md:py-4 ${course.theme.btn} text-white rounded-2xl font-black text-[10px] md:text-xs uppercase tracking-widest ${course.theme.btnShadow} hover:shadow-[0_2px_0_#00000020] hover:translate-y-[4px] active:shadow-none transition-all`}>
                  Start Training
                  <Sparkles size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- TRUST FOOTER --- */}
        <div className="mt-16 md:mt-24 flex flex-wrap justify-center gap-4 md:gap-12">
            {[
                { icon: "🏆", label: "FIDE Certified", color: "bg-amber-50 text-amber-600" },
                { icon: "🌍", label: "50+ Countries", color: "bg-blue-50 text-blue-600" },
                { icon: "👨‍👩‍👧", label: "10k+ Families", color: "bg-purple-50 text-purple-600" }
            ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 md:gap-3 bg-white px-4 md:px-6 py-2.5 md:py-3 rounded-xl md:rounded-2xl border-2 border-slate-50 shadow-sm">
                    <span className="text-xl md:text-2xl">{item.icon}</span>
                    <span className="text-slate-900 font-black text-[9px] md:text-xs uppercase tracking-widest">{item.label}</span>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}