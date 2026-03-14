"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowUpRight, 
  CreditCard, 
  Zap,
  ShieldCheck
} from 'lucide-react';

const PaymentLinksPage: React.FC = () => {
  return (
    <section className="py-35 md:py-42 bg-white relative overflow-hidden font-sans min-h-[70vh] flex items-center">
      
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#2563EB]/5 blur-[80px] md:blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#F59E0B]/5 blur-[80px] md:blur-[120px] -z-10" />

      {/* Ghost Background Decal */}
      <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] lg:text-[25rem] font-[1000] text-slate-50 leading-none select-none -z-10 tracking-tighter uppercase italic">
        PAY
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-5xl relative z-10">
        
        {/* --- HEADER --- */}
        <div className="text-center space-y-6 mb-16 md:mb-24">
          <div className="flex items-center justify-center gap-3">
            <div className="h-1 w-12 bg-[#2563EB]"></div>
            <span className="text-[#8B5E3C] font-black text-xs uppercase tracking-[0.4em]">Checkout</span>
            <div className="h-1 w-12 bg-[#F59E0B]"></div>
          </div>
          
          <h2 className="text-4xl sm:text-4xl md:text-5xl font-[1000] text-[#1A1A1A] leading-none uppercase italic tracking-tighter">
            Choose Your <br />
            <span className="text-[#2563EB]">Payment</span> <span className="text-[#F59E0B]">Gateway</span>
          </h2>
          
          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.2em]">
            Secure encrypted transactions • Instant Enrollment
          </p>
        </div>

        {/* --- PAYMENT BUTTONS GRID --- */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          
          {/* LINK 1: PAYPAL / INT CARD */}
          <motion.a
            href="https://paypal.me/PriyaRangAcademy" // Replace with actual link
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            viewport={{ once: true }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-[#2563EB] rounded-[2rem] md:rounded-[3rem] rotate-2 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative bg-white border-2 border-slate-100 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-xl flex flex-col items-center text-center gap-6">
              <div className="w-20 h-20 bg-[#2563EB]/10 rounded-3xl flex items-center justify-center">
                <CreditCard className="w-10 h-10 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-[1000] text-[#1A1A1A] uppercase italic leading-tight">PayPal & Cards</h3>
                <p className="text-[10px] font-black text-[#8B5E3C] uppercase tracking-widest mt-2">International Payments</p>
              </div>
              <div className="w-full bg-[#2563EB] text-white py-5 rounded-2xl font-[1000] uppercase italic text-sm tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-blue-200">
                Pay with PayPal <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </motion.a>

          {/* LINK 2: STANDARD PAYMENT LINK */}
          <motion.a
            href="/payment" // Replace with actual link
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -8 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="group relative"
          >
            <div className="absolute inset-0 bg-[#F59E0B] rounded-[2rem] md:rounded-[3rem] -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative bg-white border-2 border-slate-100 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-xl flex flex-col items-center text-center gap-6">
              <div className="w-20 h-20 bg-[#F59E0B]/10 rounded-3xl flex items-center justify-center">
                <Zap className="w-10 h-10 text-[#F59E0B]" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-[1000] text-[#1A1A1A] uppercase italic leading-tight">Secure Checkout</h3>
                <p className="text-[10px] font-black text-[#8B5E3C] uppercase tracking-widest mt-2">Cards & Digital Wallets</p>
              </div>
              <div className="w-full bg-slate-900 text-white py-5 rounded-2xl font-[1000] uppercase italic text-sm tracking-widest flex items-center justify-center gap-3 shadow-xl">
                Pay Securely <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </motion.a>

        </div>

        {/* --- FOOTER SAFETY --- */}
        <div className="mt-16 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">SSL Secured • PCI Compliant Gateway</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PaymentLinksPage;