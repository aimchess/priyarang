"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Trophy, 
  Star, 
  Quote, 
  Award,
  ShieldCheck,
  BrainCircuit,
  Medal
} from "lucide-react";

export default function TeamSection() {
  const achievements = [
    { year: "2017", text: "1st Rank: All India Below 1600 Chess Championship", icon: <Trophy className="w-5 h-5" /> },
    { year: "2013", text: "2nd Rank: All India International Rating Tournament", icon: <Medal className="w-5 h-5" /> },
    { year: "2011", text: "9th Rank: National U-20 Chess Championship", icon: <Star className="w-5 h-5" /> },
    { year: "2023", text: "Awarded National Chess Instructor Title", icon: <ShieldCheck className="w-5 h-5" /> },
    { year: "Career", text: "Multiple Participations in State & National Championships", icon: <Award className="w-5 h-5" /> }
  ];

  return (
    <section className="relative py-16 md:py-24 bg-white font-sans overflow-hidden">
      
      {/* --- BACKGROUND GHOST DECAL --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[6rem] sm:text-[12rem] md:text-[20rem] font-[1000] text-slate-50 leading-none select-none -z-0 tracking-tighter uppercase italic pointer-events-none whitespace-nowrap opacity-50 sm:opacity-100">
        STRATEGIST
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* --- TOP SECTION: Editorial Split --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-center mb-16 md:mb-24">
          
          {/* LEFT: Image Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative group max-w-[320px] sm:max-w-[420px] mx-auto lg:mx-0">
              {/* Decorative Frame Behind */}
              <div className="absolute inset-0 border-[3px] border-[#F59E0B] rounded-[2.5rem] md:rounded-[3.5rem] rotate-6 group-hover:rotate-3 transition-transform duration-500" />
              
              {/* Main Profile Image */}
              <div className="relative rounded-[2rem] md:rounded-[3rem] border-[6px] md:border-[8px] border-white overflow-hidden shadow-2xl bg-slate-100 aspect-[4/5] z-10">
                <Image 
                  src="/coach.webp" 
                  alt="Vivek Singh" 
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                
                {/* Floating Badge on Image */}
                <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-white/90 backdrop-blur-md border border-slate-200 px-3 py-1.5 md:px-4 md:py-2 rounded-xl md:rounded-2xl shadow-xl flex items-center gap-2">
                   <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 animate-pulse" />
                   <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-[#1A1A1A]">National Instructor</span>
                </div>
              </div>

              {/* Founder Label Pill */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 bg-[#1A1A1A] text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl border-2 border-[#F59E0B] shadow-2xl w-[90%] sm:w-auto sm:min-w-[240px] text-center">
                  <h3 className="text-lg md:text-xl font-[1000] uppercase italic tracking-tighter">Vivek Singh</h3>
                  <p className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] text-[#F59E0B]">Academy Founder</p>
              </div>
            </div>
          </div>

          {/* RIGHT: Content & Bio */}
          <div className="lg:col-span-7 space-y-8 md:space-y-10 text-center lg:text-left pt-6 lg:pt-0">
            <div className="space-y-4 md:space-y-6">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="h-1 w-8 md:w-12 bg-[#2563EB]"></div>
                <span className="text-[#8B5E3C] font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em]">The Mastermind</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[1000] text-[#1A1A1A] leading-[1.1] md:leading-[0.9] uppercase italic tracking-tighter">
                Mastering The <br className="hidden md:block" />
                <span className="text-[#2563EB]">Thinking</span> Process.
              </h2>

              <p className="text-slate-600 font-bold text-base md:text-lg lg:text-xl leading-snug max-w-2xl mx-auto lg:mx-0">
                As a FIDE-rated <span className="text-[#1A1A1A]">National Chess Instructor</span>, Vivek Singh transforms 64 squares into a psychological arena. With over a decade of elite experience, he builds mindsets that conquer boards and beyond.
              </p>
            </div>

            {/* Philosophy Box (Royal Blue Theme) */}
            <div className="relative bg-[#2563EB] rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-2xl shadow-blue-900/10 overflow-hidden group text-left">
              <Quote className="absolute top-4 right-4 md:top-6 md:right-8 text-white/10 w-16 h-16 md:w-24 md:h-24 rotate-12" />
              
              <div className="relative z-10 space-y-4 md:space-y-6">
                <div className="flex items-center gap-3 text-white">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <BrainCircuit className="w-5 h-5 md:w-6 md:h-6 text-[#F59E0B]" />
                  </div>
                  <h4 className="text-base md:text-lg font-[1000] uppercase italic tracking-wider">The Coaching Philosophy</h4>
                </div>
                
                <p className="text-white text-lg sm:text-xl md:text-2xl font-bold italic leading-tight">
                  "Chess isn't about rote memorization. It's about building a disciplined thinking process. I teach my students to visualize tomorrow's victory through today's calculation."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* --- BOTTOM SECTION: Career Achievements --- */}


      </div>
    </section>
  );
}