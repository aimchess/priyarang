"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  ChevronRight, 
  Home, 
  Newspaper, 
  PenTool, 
  Sparkles 
} from "lucide-react";

const JournalBanner: React.FC = () => {
  const bgImages = [
    "/about1.jpeg",
    "/about2.webp",
    "/ad.jpg",
    "/inter.jpeg",
    "/global.webp",
    "/footer.png",
    "/footer.webp",
    "/board.png",
  ];

  return (
    // Standardized padding to py-22 md:py-30 to match Gallery exactly
    // This provides the perfect "frame" for the tilted background grid
    <div className="relative w-full bg-white py-22 md:py-30 px-4 sm:px-6 overflow-hidden font-sans border-b border-slate-100">
      
      {/* --- LIGHT NETFLIX GRID BACKGROUND --- */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Radial White Mask (Centers focus for text legibility) */}
        <div className="absolute inset-0 z-10" />
        
        {/* Tilted Image Grid - Positioned identically to the gallery grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 md:gap-4 w-[115%] h-[115%] -translate-x-[5%] -translate-y-[5%] rotate-[-3deg] opacity-[0.12] grayscale">
          {bgImages.map((src, i) => (
            <div key={i} className="aspect-square rounded-xl md:rounded-2xl bg-slate-100 overflow-hidden border border-slate-200">
              <img src={src} alt="journal background" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-7xl relative z-20">
        <div className="flex flex-col items-center text-center space-y-4 md:space-y-6">
          
          {/* --- COMPACT BREADCRUMBS --- */}
          <nav className="flex items-center gap-1.5 md:gap-2 bg-white/90 backdrop-blur-sm border border-slate-100 px-3 md:px-4 py-1.5 md:py-2 rounded-full shadow-sm mb-2">
            <a href="/" className="text-[#2563EB] hover:opacity-80 transition-opacity flex items-center gap-1 text-[9px] md:text-[10px] font-black uppercase tracking-widest">
              <Home className="w-2.5 h-2.5 md:w-3 md:h-3" strokeWidth={3} /> HOME
            </a>
            <ChevronRight className="w-2.5 h-2.5 md:w-3 md:h-3 text-slate-300" strokeWidth={4} />
            <span className="text-[#F59E0B] text-[9px] md:text-[10px] font-black uppercase tracking-widest">OUR JOURNAL</span>
          </nav>

          {/* --- MAIN TITLE --- */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="relative inline-block"
          >
            {/* Standardized size: text-4xl sm:text-5xl md:text-7xl */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-[1000] leading-none tracking-tighter uppercase italic">
              <span className="text-[#2563EB]">THE</span> <span className="text-[#F59E0B]">JOURNAL</span>
              <span className="text-[#2563EB]">.</span>
            </h1>
            
            {/* Floating Newspaper Badge - Exactly same position as Gallery Camera badge */}
            <div className="absolute -top-4 -right-6 sm:-top-6 sm:-right-14 rotate-12 bg-[#2563EB] text-white p-2 md:p-2.5 rounded-xl md:rounded-2xl shadow-xl border-2 border-white shrink-0">
              <Newspaper className="w-4 h-4 md:w-5 md:h-5" fill="currentColor" />
            </div>
          </motion.div>

          {/* --- SUBTITLE --- */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center space-y-2 pt-1 md:pt-2"
          >
             <p className="text-slate-400 font-black text-[9px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em]">
              Insights, Strategy & Academy Stories
            </p>
            
            {/* Accent Icons */}
            <div className="flex items-center gap-3 md:gap-4 text-[#F59E0B] opacity-40">
                <PenTool className="w-3 h-3 md:w-3.5 md:h-3.5" />
                <Sparkles className="w-3 h-3 md:w-3.5 md:h-3.5" fill="currentColor" />
                <PenTool className="w-3 h-3 md:w-3.5 md:h-3.5" />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Branded Bottom Border Accents */}
      <div className="absolute bottom-0 left-0 w-full h-1 md:h-1.5 flex opacity-20">
        <div className="flex-1 bg-[#2563EB]" />
        <div className="flex-1 bg-[#F59E0B]" />
        <div className="flex-1 bg-[#2563EB]" />
      </div>
    </div>
  );
};

export default JournalBanner;