"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Trophy, Zap } from "lucide-react";

export default function DiscountOfferSection() {
  return (
    <section className="bg-[#F8FBFF] py-12 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* --- COMPACT DISCOUNT BANNER --- */}
<motion.div 
  initial={{ opacity: 0, y: 10 }}
  whileInView={{ opacity: 1, y: 0 }}
  className="max-w-4xl mx-auto mb-10 md:mb-16 px-2"
>
  <div className="bg-blue-50 border-2 border-blue-100 rounded-[1.5rem] md:rounded-full p-4 md:p-2 md:pl-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
    <div className="flex items-center gap-3">
      <div className="bg-blue-600 p-1.5 rounded-full text-white shrink-0 hidden md:block">
        <Zap size={14} fill="currentColor" />
      </div>
      <p className="text-slate-700 font-bold text-[13px] md:text-sm leading-tight text-center md:text-left">
        Enroll in any 2 courses and get <span className="text-blue-600 font-black">5% off</span>. 
        <span className="hidden md:inline mx-2 text-slate-300">|</span> 
        <br className="md:hidden" />
        Enroll in the full course program and get <span className="text-blue-600 font-black">10% off</span>.
      </p>
    </div>
    <Link 
      href="/contact" 
      className="w-full md:w-auto bg-blue-600 hover:bg-slate-900 text-white px-8 py-3 rounded-[1.2rem] md:rounded-full font-black uppercase italic text-[11px] tracking-wider transition-all shadow-md flex items-center justify-center gap-2 group"
    >
      Contact Us Now
      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
    </Link>
  </div>
</motion.div>
      </div>
    </section>
  );
}