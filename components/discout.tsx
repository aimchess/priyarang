"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Sparkles, Percent } from "lucide-react";

export default function DiscountOfferSection() {
  return (
    <section className="bg-[#F8FBFF] py-10 md:py-16 px-4">
      <div className="container mx-auto max-w-7xl">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-white border-2 border-blue-100 rounded-[2rem] lg:rounded-full p-2 pl-2 md:pl-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl shadow-blue-900/5 relative overflow-hidden">
            
            {/* Background Accent Decor */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -z-0 opacity-50" />

            {/* --- LEFT SIDE: THE OFFERS --- */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 z-10 py-4 lg:py-0 w-full lg:w-auto">
              {/* Badge */}
              <div className="bg-blue-600 text-white px-4 py-2 rounded-full flex items-center gap-2 shrink-0 shadow-lg shadow-blue-200">
                <Zap size={14} fill="currentColor" className="animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Special Offer</span>
              </div>

              {/* Text Blocks */}
              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-10 text-center md:text-left">
                {/* Offer 1 */}
                <div className="space-y-0.5">
                  <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">Multi-Course</p>
                  <p className="text-slate-900 font-bold text-sm md:text-base">
                    Any 2 Courses: <span className="text-blue-600 font-[1000] italic uppercase">5% OFF</span>
                  </p>
                </div>

                {/* Vertical Divider (Desktop Only) */}
                <div className="hidden sm:block h-8 w-[1px] bg-slate-100" />

                {/* Offer 2 */}
                <div className="space-y-0.5">
                  <p className="text-slate-400 text-[9px] font-black uppercase tracking-widest">Full Academy</p>
                  <p className="text-slate-900 font-bold text-sm md:text-base">
                    Full Program: <span className="text-blue-600 font-[1000] italic uppercase">10% OFF</span>
                  </p>
                </div>
              </div>
            </div>

            {/* --- RIGHT SIDE: CTA --- */}
            <Link 
              href="/contact" 
              className="w-full lg:w-auto bg-slate-900 hover:bg-blue-600 text-white px-10 py-5 lg:py-4 rounded-[1.5rem] lg:rounded-full font-black uppercase italic text-xs md:text-sm tracking-widest transition-all shadow-xl hover:shadow-blue-200 flex items-center justify-center gap-3 group shrink-0 active:scale-95"
            >
              Claim Discount
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Sub-text footer */}
          <div className="mt-4 flex items-center justify-center gap-4 opacity-40">
            <div className="flex items-center gap-1.5">
               <Sparkles size={12} className="text-blue-600" />
               <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Limited Period Offer</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Terms Apply</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
