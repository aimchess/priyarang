"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { motion, useAnimationControls } from "framer-motion";
import { Award, Zap, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const coaches = [
  { id: 1, name: "Anish PV", role: "Founder & CEO", specialty: "Cognitive Chess", isFideRated: true, image: "/anish1.jpeg", accent: "border-[#10B981]", bg: "bg-[#10B981]" },
  { id: 2, name: "Soumyadip Kundu", role: "Trainer", specialty: "Endgame Strategy", isFideRated: true, image: "/soumydip.jpeg", accent: "border-[#2563EB]", bg: "bg-[#2563EB]" },
  { id: 4, name: "Abhijeet Kumar", role: "Trainer", specialty: "Opening Theory", isFideRated: true, image: "/abhijeet.jpeg", accent: "border-slate-800", bg: "bg-slate-800" },
  { id: 5, name: "Pratik Vinod Tayde", role: "Beginner Specialist", specialty: "Cognitive Chess", isFideRated: true, image: "/pratik.jpeg", accent: "border-[#10B981]", bg: "bg-[#10B981]" },
  { id: 6, name: "Aanchal Bhandari", role: "Trainer", specialty: "Youth Development", isFideRated: true, image: "/aanchal.jpeg", accent: "border-[#2563EB]", bg: "bg-[#2563EB]" },
  { id: 3, name: "Shashank Shekhar", role: "Trainer", specialty: "Tactical Patterns", isFideRated: false, image: "/shashank.jpeg", accent: "border-[#F59E0B]", bg: "bg-[#F59E0B]" },
  { id: 7, name: "Priyamvadha Om", role: "Advisor", specialty: "Basic Level", isFideRated: false, image: "/achal.jpeg", accent: "border-[#10B981]", bg: "bg-[#10B981]" },
  { id: 8, name: "Thejus Om", role: "Trainer", specialty: "Basic Level", isFideRated: false, image: "/thejus.jpeg", accent: "border-[#2563EB]", bg: "bg-[#2563EB]" },
   ];

// Duplicate the array for seamless infinite scroll
const duplicatedCoaches = [...coaches, ...coaches];

export default function CoachesSection() {
  const [mustFinish, setMustFinish] = useState(false);
  const [rerender, setRerender] = useState(false);

  // Auto-scroll logic: 
  // We animate the container from 0 to -50% (since we duplicated the array)
  return (
    <section className="py-20 md:py-12 bg-[#FFFFFF] overflow-hidden font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-8xl">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-[#2563EB] px-4 py-2 rounded-full mb-6">
              <Zap size={14} className="fill-current" />
              <span className="text-[10px] font-black uppercase tracking-widest">Expert Mentorship</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-[1000] text-slate-900 tracking-tighter uppercase leading-none mb-6">
              Meet Our <span className="text-[#2563EB]">Masters</span>
            </h2>

            <div className="relative">
              <Quote className="absolute -top-2 -left-6 text-blue-100 w-12 h-12 -z-10" />
              <p className="text-lg md:text-xl text-slate-600 font-bold leading-tight italic">
                “Our <span className="text-[#2563EB] font-black">SkillMate™</span> curriculum transforms trainers into extraordinary mentors.”
              </p>
            </div>
          </div>

          <div className="text-right hidden md:block">
             <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-1">Academy Standards</p>
             <p className="text-lg font-black text-slate-900 italic">Authored by Professionals</p>
          </div>
        </div>

        {/* --- INFINITE AUTO-SCROLLING CAROUSEL --- */}
        <div className="relative overflow-hidden group">
          <motion.div 
            className="flex gap-6 md:gap-8 w-max"
            animate={{
              x: [0, "-50%"], // Animates half the width (one full set of coaches)
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25, // Adjust speed (higher = slower)
                ease: "linear",
              },
            }}
            // Pause on hover
            whileHover={{ animationPlayState: "paused" }}
          >
            {duplicatedCoaches.map((coach, index) => (
              <div
                key={`${coach.id}-${index}`}
                className="w-[300px] md:w-[380px] group relative py-4 flex-shrink-0"
              >
                {/* Main Card */}
                <div className={`relative bg-white rounded-[2.5rem] p-4 border-2 ${coach.accent} border-b-[10px] transition-all duration-300`}>
                  
                  {/* Image Area */}
                  <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-slate-100 mb-6">
                    {coach.isFideRated && (
                      <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl shadow-xl border-2 border-blue-50">
                        <Award size={14} className="text-[#2563EB]" strokeWidth={3} />
                        <span className="text-[10px] font-black text-slate-900 uppercase tracking-tight">FIDE Rated</span>
                      </div>
                    )}

                    <div className="w-full h-full relative">
                       <Image 
                        src={coach.image} 
                        alt={coach.name} 
                        fill 
                        className="object-cover group-hover:scale-105 transition-transform duration-700" 
                       />
                       <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-60" />
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                       <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-3 rounded-2xl">
                          <p className="text-white/80 text-[8px] font-black uppercase tracking-widest mb-0.5">Focus</p>
                          <p className="text-white text-xs font-black truncate uppercase tracking-tighter">{coach.specialty}</p>
                       </div>
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="px-2 pb-4 text-center">
                    <h3 className="text-2xl md:text-3xl font-[1000] text-slate-900 tracking-tighter leading-none mb-2 uppercase">
                      {coach.name}
                    </h3>
                    <p className="text-[#2563EB] font-black text-xs uppercase tracking-[0.2em] opacity-80">
                      {coach.role}
                    </p>
                  </div>
                </div>

                {/* 3D Background Shadow */}
                <div className={`absolute inset-0 translate-x-3 translate-y-6 rounded-[2.5rem] ${coach.bg} opacity-5 -z-10`} />
              </div>
            ))}
          </motion.div>
          
          </div>

        {/* --- Navigation Hint --- */}
        <div className="mt-12 flex items-center justify-center gap-4 text-slate-300">
            <ChevronLeft size={20} className="animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Hover to pause & inspect</span>
            <ChevronRight size={20} className="animate-pulse" />
        </div>
      </div>
    </section>
  );
}