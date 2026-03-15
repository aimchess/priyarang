"use client";

import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  BookOpen, 
  Target, 
  Search, 
  Gamepad2, 
  UserCheck, 
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// Array of images to cycle through
const carouselImages = [
  "/16.jpeg",
  "/11.jpeg",
  "/13.jpeg",
  "/15.jpeg",
  "/20.jpeg"
];

export default function WhyChooseUsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-change image every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const points = [
    {
      title: "World's Best Curriculum",
      description: "Structured learning paths curated by international masters.",
      icon: <BookOpen className="text-[#2563EB]" size={24} />,
    },
    {
      title: "Weekly Tournaments",
      description: "Compete in puzzle races and academy leagues every week.",
      icon: <Trophy className="text-[#F59E0B]" size={24} />,
    },
    {
      title: "Game Analysis",
      description: "Detailed reviews of your games to fix recurring mistakes.",
      icon: <Search className="text-[#2563EB]" size={24} />,
    },
    {
      title: "Skill Training",
      description: "Structured drills to enhance memory, thinking ability, visualization, board vision, and time management.",
      icon: <Target className="text-[#F59E0B]" size={24} />,
    },
    {
      title: "Activity & Fun",
      description: "Learning chess concepts through fun activities, animated fun videos, and visual diagrams.",
      icon: <Gamepad2 className="text-[#2563EB]" size={24} />,
    },
    {
      title: "Individual Attention",
      description: "Small batches ensuring personalized growth for every child.",
      icon: <UserCheck className="text-[#F59E0B]" size={24} />,
    },
  ];

  return (
    <section className="bg-[#FFFFFF] py-16 md:py-24 px-4 sm:px-6 lg:px-16 overflow-hidden">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* --- LEFT CONTENT --- */}
          <div className="lg:col-span-7 space-y-8 md:space-y-12 order-2 lg:order-1 text-center lg:text-left">
            <div className="space-y-4">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <div className="h-1 w-8 md:w-12 bg-[#2563EB]"></div>
                <span className="text-[#2563EB] font-bold text-xs md:text-sm uppercase tracking-widest">
                  Why PriyaRang
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-[900] text-[#1A1A1A] leading-[1.1] tracking-tighter">
                The Secret Behind Our <br className="hidden md:block" />
                <span className="italic font-serif text-[#F59E0B]">Champions</span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6 md:gap-y-8">
              {points.map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx} 
                  /* 
                     UPDATED CLASSES: 
                     - Added border and padding for mobile 
                     - Removed border and padding for desktop (sm: border-0 sm: p-0)
                  */
                  className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 group border border-slate-100 sm:border-0 p-6 sm:p-0 rounded-3xl sm:rounded-none shadow-sm sm:shadow-none"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100 group-hover:scale-110 transition-transform border border-slate-50">
                      {item.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-[#1A1A1A] font-[800] text-base md:text-lg leading-tight uppercase tracking-tight">
                      {item.title}
                    </h4>
                    <p className="text-[#4A4A4A] text-sm font-bold leading-snug">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-4">
              <Link href="/courses">
                <button className="w-full sm:w-auto flex items-center justify-center gap-4 bg-[#2563EB] text-white px-8 py-4 rounded-full font-black text-sm md:text-md shadow-xl hover:bg-black hover:scale-105 active:scale-95 transition-all uppercase tracking-wider">
                  Explore Our Program
                  <CheckCircle2 size={20} className="text-[#F59E0B]" />
                </button>
              </Link>
            </div>
          </div>

          {/* --- RIGHT COLUMN: ANIMATED IMAGE CAROUSEL --- */}
          <div className="lg:col-span-5 relative order-1 lg:order-2 px-4 md:px-0">
            <div className="relative z-10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden border-[6px] md:border-[8px] border-white shadow-2xl lg:rotate-2 max-w-[450px] mx-auto lg:max-w-none bg-slate-100">
              
              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentIndex}
                  src={carouselImages[currentIndex]} 
                  alt="Academy Life" 
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="w-full h-full object-cover aspect-[6/5]"
                />
              </AnimatePresence>
              
              {/* Floating Badge */}
              <div className="absolute top-6 -left-4 md:-left-6 bg-[#2563EB] text-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-2xl -rotate-6 hidden sm:block z-20">
                <p className="text-2xl md:text-3xl font-black">#1</p>
                <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest leading-none">Academy in<br/>Region</p>
              </div>
            </div>

            {/* Background Decorative Element */}
            <div className="absolute -bottom-10 -right-10 w-48 md:w-64 h-48 md:h-64 bg-[#F59E0B] rounded-full blur-[60px] md:blur-[80px] opacity-20 z-0"></div>
            <div className="absolute -top-6 -left-6 md:-top-10 md:-left-10 w-32 md:w-40 h-32 border-[8px] md:border-[10px] border-[#E5D3B3] rounded-full z-0 opacity-40"></div>
          </div>

        </div>
      </div>
    </section>
  );
}