"use client";

import React, { useState } from "react";
import { 
  Plus, 
  Minus,
  HelpCircle,
  Trophy,
  MessageCircle,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "Why online chess is better for kids?",
    answer: "Online chess offers instant game analysis, access to global tournaments from home, and interactive tools like digital puzzle races that keep kids engaged far longer than traditional boards.",
  },
  {
    question: "What is the right age to start?",
    answer: "At Priyarang, we find 5 to 7 years old is the perfect 'golden age'. This is when children develop the cognitive ability to understand patterns while being young enough to build lifelong focus.",
  },
  {
    question: "Why Priyarang Chess Academy?",
    answer: "We don't just teach moves; we follow a world-class curriculum with FIDE-rated masters, weekly internal leagues, and a fun-based approach that makes strategy feel like a game.",
  },
  {
    question: "Do we get a completion certificate?",
    answer: "Absolutely. Every student receives an official Priyarang Academy Certificate upon completing their level and passing the graduation assessment.",
  },
];

export default function PriyarangFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-16 md:py-24 bg-[#F8FBFF] font-sans overflow-hidden">
      
      {/* --- GHOST BACKGROUND TEXT (Hidden on mobile) --- */}
      <div className="hidden lg:block absolute top-1/2 left-10 -translate-y-1/2 text-[15rem] font-[1000] text-blue-600/5 leading-none select-none -z-10 tracking-tighter uppercase italic">
        HELP
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* --- LEFT COLUMN: FAQ CONTENT --- */}
          <div className="lg:col-span-7 order-1">
            <div className="space-y-4 mb-10 md:mb-12 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#EBF2FF] px-4 py-2 rounded-full border border-blue-100 shadow-sm">
                <HelpCircle size={16} className="text-[#2563EB]" />
                <span className="text-[#2563EB] font-black text-[10px] md:text-xs uppercase tracking-[0.2em]">
                  Academy Support
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-[1000] text-slate-900 leading-none tracking-tighter uppercase">
                Got <span className="text-[#F59E0B]">Questions</span>
                <span className="text-[#2563EB]">?</span>
              </h2>
            </div>

            <div className="space-y-4 md:space-y-5">
              {faqData.map((item, index) => (
                <div 
                  key={index}
                  className={`group rounded-[2rem] md:rounded-[2.5rem] overflow-hidden transition-all duration-300 border-b-[4px] md:border-b-[6px] ${
                    openIndex === index 
                    ? 'bg-[#2563EB] border-blue-800 shadow-xl' 
                    : 'bg-[#F59E0B] border-[#b45309] shadow-lg'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full flex items-center justify-between p-5 md:p-8 text-left"
                  >
                    <span className="font-black uppercase text-base md:text-xl pr-4 tracking-tight leading-tight text-white drop-shadow-sm">
                      {item.question}
                    </span>
                    
                    {/* Arcade Style Toggle Button */}
                    <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white flex items-center justify-center transition-all shadow-md group-active:scale-90">
                      {openIndex === index 
                        ? <Minus className="w-5 h-5 md:w-6 md:h-6 text-[#2563EB]" strokeWidth={4} /> 
                        : <Plus className="w-5 h-5 md:w-6 md:h-6 text-[#F59E0B]" strokeWidth={4} />
                      }
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 md:px-8 pb-6 md:pb-8">
                          <div className="h-[2px] w-full mb-4 md:mb-6 bg-white/20 rounded-full" />
                          <p className="font-bold text-sm md:text-lg leading-relaxed text-white/90">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* --- RIGHT COLUMN: BRANDED IMAGE --- */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 pt-6 md:pt-12 order-2">
            <div className="relative group max-w-[450px] mx-auto lg:max-w-none">
              
              {/* Overlapping Branded Frames */}
              <div className="absolute inset-0 border-[4px] md:border-[6px] border-[#2563EB] rounded-[2.5rem] md:rounded-[4rem] rotate-[-6deg] opacity-10" />
              <div className="absolute inset-0 bg-[#F59E0B] rounded-[2.5rem] md:rounded-[4rem] rotate-[4deg]" />
              
              {/* Image Container */}
              <div className="relative border-[6px] md:border-[10px] border-white rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl bg-white aspect-[4/5] z-10">
                <img 
                  src="/footer.webp" 
                  alt="Chess coaching support"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Action Sticker */}
                <div className="absolute top-4 right-4 md:top-8 md:right-8 bg-[#2563EB] p-3 md:p-4 rounded-2xl md:rounded-3xl shadow-xl -rotate-12 border-[3px] md:border-4 border-white">
                  <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-white fill-white" />
                </div>

                {/* Bottom Branded Label */}
                <div className="absolute bottom-4 left-0 right-0 md:bottom-8 px-4 md:px-6">
                  <div className="bg-slate-900 text-white p-4 md:p-5 rounded-[1.5rem] md:rounded-[2rem] border-2 border-white/20 flex items-center justify-between shadow-2xl">
                    <div className="pr-2">
                      <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-[#F59E0B] mb-1">Live Chat Available</p>
                      <p className="text-xs md:text-sm font-black">Friendly Expert Support</p>
                    </div>
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#2563EB] rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                       <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-white fill-current" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Victory Badge Sticker */}
              <motion.div 
                animate={{ rotate: [12, 8, 12] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-20 h-20 md:w-28 md:h-28 bg-[#2563EB] border-[6px] md:border-[8px] border-white rounded-full flex items-center justify-center shadow-2xl z-20"
              >
                <Trophy className="w-8 h-8 md:w-12 md:h-12 text-[#F59E0B] fill-current" />
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}