"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
import { 
  ChevronLeft, 
  ChevronRight, 
  Star,
  Sparkles,
  Trophy,
  Crown
} from 'lucide-react';
import { motion } from 'framer-motion';

const achievers = [
  {
    id: 1,
    name: "VIHA JAIN",
    age: "Elite",
    achievement: "Outstanding Performance In",
    highlight: "INTER-SCHOOL CHESS",
    description: "Secured 2nd Place in Team Competition and 3rd Place Individually on the First Board.",
    flag: "https://flagcdn.com/w160/in.png",
    image: "/ach1.jpeg", // Replace with actual image path
  },
  {
    id: 2,
    name: "AAMIR YASSAR",
    age: "Rated",
    achievement: "Officially Achieved",
    highlight: "FIDE RATING",
    description: "Earned official international recognition and a global chess ranking from FIDE.",
    flag: "https://flagcdn.com/w160/in.png",
    image: "/ach2.jpeg", // Replace with actual image path
  },
  {
    id: 3,
    name: "ARYASH",
    age: "Rising Star",
    achievement: "Podium Finish At",
    highlight: "SEIGLE CUP 2026",
    description: "Demonstrated exceptional strategy to be crowned Runner-Up in this prestigious tournament.",
    flag: "https://flagcdn.com/w160/in.png",
    image: "/ach3.jpeg", // Replace with actual image path
  },
];

export default function AchieversSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'l' | 'r') => {
    if (scrollRef.current) {
      const amount = 340;
      scrollRef.current.scrollBy({ left: dir === 'l' ? -amount : amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 md:py-20 bg-[#F8FBFF] overflow-hidden font-sans">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-6">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-[#EBF2FF] px-3 py-1.5 rounded-full border border-blue-100">
              <Trophy size={14} className="text-[#2563EB]" />
              <span className="text-[#2563EB] font-black text-[10px] uppercase tracking-[0.2em]">
                Wall of Fame
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-none tracking-tight">
              Our Chess <span className="text-[#2563EB]">Achievers</span>
              <span className="text-[#F59E0B]">!</span>
            </h2>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3 justify-center md:justify-end">
            <button 
              onClick={() => scroll('l')} 
              className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white border-2 border-slate-200 text-slate-400 flex items-center justify-center hover:border-[#2563EB] hover:text-[#2563EB] shadow-[0_4px_0_#e2e8f0] hover:shadow-[0_4px_0_#dbeafe] transition-all active:translate-y-1 active:shadow-none"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
            </button>
            <button 
              onClick={() => scroll('r')} 
              className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white border-2 border-slate-200 text-slate-400 flex items-center justify-center hover:border-[#2563EB] hover:text-[#2563EB] shadow-[0_4px_0_#e2e8f0] hover:shadow-[0_4px_0_#dbeafe] transition-all active:translate-y-1 active:shadow-none"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* --- CARDS ROW --- */}
        <div 
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-10 pt-16 md:pt-12 px-2 scroll-pl-4 md:scroll-pl-0"
        >
          {achievers.map((item, index) => (
            <motion.div 
              key={`${item.id}-${index}`}
              whileHover={{ y: -10 }}
              className="snap-start md:snap-center shrink-0 relative"
            >
              {/* Profile Image Overlay */}
              <div className="absolute -top-12 left-6 z-30 w-28 h-36 md:w-32 md:h-40 rounded-[1.5rem] md:rounded-[2rem] border-[4px] md:border-[6px] border-white shadow-xl overflow-hidden -rotate-3 bg-slate-200">
                {/* Fallback to a color or specific image if file doesn't exist yet */}
                <Image src={item.image} alt={item.name} fill className="object-cover" />
                <div className="absolute top-2 left-2 bg-[#F59E0B] p-1.5 rounded-lg md:rounded-xl border border-white shadow-md">
                    <Crown className="w-2.5 h-2.5 md:w-3 md:h-3 text-white fill-white" />
                </div>
              </div>

              {/* MAIN BLUE CARD */}
              <div className="relative w-[280px] md:w-[310px] h-[420px] md:h-[450px] bg-[#2563EB] rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-8 pt-32 md:pt-36 overflow-hidden flex flex-col justify-between shadow-[0_20px_40px_-10px_rgba(37,99,235,0.3)] border-b-[6px] md:border-b-[8px] border-r-[3px] md:border-r-[4px] border-[#1E40AF]">
                
                {/* Background Decoration */}
                <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute top-6 right-6 text-white/10">
                  <Sparkles className="w-[60px] h-[60px] md:w-[80px] md:h-[80px]" strokeWidth={1} />
                </div>

                {/* Name & Title Block */}
                <div className="absolute top-6 right-6 md:top-8 md:right-8 text-right">
                  <h3 className="text-base md:text-lg font-black text-white leading-tight tracking-tight uppercase max-w-[120px] md:max-w-[140px]">
                    {item.name}
                  </h3>
                  <p className="text-[9px] md:text-[10px] font-black text-blue-200 uppercase tracking-widest mt-1">{typeof item.age === 'number' ? `Age: ${item.age}` : item.age}</p>
                </div>

                {/* Achievement Body */}
                <div className="relative z-10 space-y-2 md:space-y-3">
                  <div className="w-10 md:w-12 h-1 md:h-1.5 bg-[#F59E0B] rounded-full" />
                  <div className="space-y-0.5">
                    <p className="text-white/80 text-xs md:text-sm font-bold">
                      {item.achievement}
                    </p>
                    <p className="text-[#F59E0B] text-xl md:text-2xl font-black tracking-tighter uppercase leading-none">
                      {item.highlight}
                    </p>
                  </div>
                  <p className="text-white/90 text-[11px] md:text-[13px] font-bold leading-snug">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Section */}
                <div className="relative flex justify-between items-end mt-4">
                  
                  {/* Verified Sticker */}
                  <div className="flex items-center gap-1.5 md:gap-2 bg-white text-[#2563EB] px-3 md:px-4 py-2 md:py-2.5 rounded-xl md:rounded-2xl rotate-[-4deg] shadow-lg border-2 border-blue-400/20">
                    <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                    <span className="text-[7px] md:text-[8px] font-black uppercase tracking-wider leading-tight">
                      Priyarang<br/>Verified
                    </span>
                  </div>

                  {/* Flag Stamp */}
                  <div className="w-12 h-8 md:w-16 md:h-10 rounded-lg md:rounded-xl border-[3px] md:border-[4px] border-white overflow-hidden shadow-lg bg-white rotate-6">
                    <img src={item.flag} alt="Country Flag" className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Corner Label */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-10">
                    <p className="text-[6px] md:text-[7px] font-black text-white uppercase tracking-[0.5em] md:tracking-[0.8em] whitespace-nowrap">LEGEND SERIES</p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}