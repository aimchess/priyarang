"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Smile, 
  TrendingUp, 
  Puzzle, 
  Map, 
  Target, 
  Swords, 
  MousePointer2, 
  Crown, 
  Dumbbell 
} from 'lucide-react';

const curriculumData = [
  { val: "384", label: "Unique Topics", icon: <BookOpen size={20} /> },
  { val: "100+", label: "Fun Activities", icon: <Smile size={20} /> },
  { val: "8 Levels", label: "Basic to Master", icon: <TrendingUp size={20} /> },
  { val: "20,000", label: "Selected Puzzles", icon: <Puzzle size={20} /> },
  { val: "5", label: "Opening Theories", icon: <Map size={20} /> },
  { val: "20", label: "Strategies", icon: <Target size={20} /> },
  { val: "40", label: "Tactics", icon: <Swords size={20} /> },
  { val: "20", label: "Positional Concepts", icon: <MousePointer2 size={20} /> },
  { val: "40", label: "Checkmate Patterns", icon: <Crown size={20} /> },
  { val: "10", label: "Skill Trainings", icon: <Dumbbell size={20} /> },
];

export default function CurriculumSection() {
  // --- ANIMATION FOR TITLE ---
  const titleText = "SkillMate™ Curriculum";
  const titleLetters = titleText.split("");

  const containerVariants = {
    animate: { transition: { staggerChildren: 0.05 } }
  };

  const letterVariants = {
    initial: { color: "#1E3A8A" },
    animate: {
      color: ["#1E3A8A", "#10B981", "#34D399", "#10B981", "#1E3A8A"],
      transition: { 
        duration: 2, 
        repeat: Infinity, 
        repeatDelay: 1, 
        ease: "easeInOut" 
      }
    }
  };

  return (
    <section className="bg-[#FFFFFF] py-12 md:py-20 px-4 sm:px-6 lg:px-12 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        
        {/* --- COMPACT HEADER --- */}
        <div className="text-center space-y-3 mb-10 md:mb-16">
          <motion.div 
            variants={containerVariants} 
            initial="initial" 
            whileInView="animate" 
            viewport={{ once: true }}
            className="flex justify-center flex-wrap"
          >
            {titleLetters.map((char, index) => (
              <motion.span
                key={index}
                variants={letterVariants}
                className="font-black text-base md:text-xl lg:text-2xl uppercase tracking-[0.2em] inline-block"
                style={{ marginRight: char === " " ? "0.4rem" : "0.02rem" }}
              >
                {char}
              </motion.span>
            ))}
          </motion.div>

          <div className="relative inline-block">
            <div className="bg-[#F59E0B] text-white px-5 py-1.5 md:px-8 md:py-2 rounded-full shadow-md border-2 border-white">
               <h2 className="text-[10px] md:text-sm font-black uppercase tracking-wider">
                 The Best Curriculum in the World
               </h2>
            </div>
          </div>
        </div>

        {/* --- COMPACT GRID --- */}
        {/* Mobile: 2 | Desktop: 5 */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {curriculumData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
              whileHover={{ y: -4, borderColor: "#10B981" }}
              className="bg-white border-b-[3px] border-r border-slate-100 p-4 md:p-6 rounded-2xl md:rounded-[2rem] shadow-sm hover:shadow-lg transition-all flex flex-col items-center text-center group"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F0FDF4] text-[#10B981] rounded-xl flex items-center justify-center mb-3 group-hover:bg-[#10B981] group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>

              <div>
                <h4 className="text-[#1A1A1A] font-black text-lg md:text-2xl leading-none">
                  {item.val}
                </h4>
                <p className="text-slate-500 text-[8px] md:text-[10px] font-black uppercase tracking-widest mt-1.5 leading-tight">
                  {item.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- SUBTLE DECORATION (No Phone Number) --- */}
        <div className="mt-12 flex justify-center">
            <div className="h-1 w-20 bg-slate-100 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}