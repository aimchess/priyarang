"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  CreditCard, 
  Zap,
  ShieldCheck,
  QrCode,
  Landmark,
  Copy,
  CheckCircle2,
  X // Added for closing modal
} from 'lucide-react';

const PaymentLinksPage: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isQrOpen, setIsQrOpen] = useState(false); // State to control QR Modal

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const bankDetails = {
    name: "PRIYARANG CHESS ACADEMY",
    acc: "20000045902265",
    routing: "028000024",
    bank: "JPMorgan Chase & Co."
  };

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden font-sans min-h-screen flex items-center">
      
      {/* --- BACKGROUND ACCENTS --- */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#2563EB]/5 blur-[80px] md:blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#F59E0B]/5 blur-[80px] md:blur-[120px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* --- HEADER --- */}
        <div className="text-center space-y-6 mb-16">
          <div className="flex items-center justify-center gap-3">
            <div className="h-1 w-12 bg-[#2563EB]"></div>
            <span className="text-[#8B5E3C] font-black text-xs uppercase tracking-[0.4em]">Secure Checkout</span>
            <div className="h-1 w-12 bg-[#F59E0B]"></div>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-[1000] text-[#1A1A1A] leading-none uppercase italic tracking-tighter">
            Select Your <br />
            <span className="text-[#2563EB]">Payment</span> <span className="text-[#F59E0B]">Method</span>
          </h2>
        </div>

        {/* --- PAYMENT GRID --- */}
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* CARD 1: PAYPAL */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative">
            <div className="absolute inset-0 bg-[#2563EB] rounded-[2.5rem] rotate-2 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative h-full bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-between items-center text-center">
              <div className="space-y-6 w-full">
                <div className="w-16 h-16 bg-[#2563EB]/10 rounded-2xl flex items-center justify-center mx-auto">
                  <CreditCard className="w-8 h-8 text-[#2563EB]" />
                </div>
                <div>
                  <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic">PayPal</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Cards & Int. Wallets</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl text-left border border-dashed border-slate-200">
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Accepted</p>
                  <p className="text-xs font-bold text-slate-700 leading-relaxed">Visa, Mastercard, Amex, and Global PayPal accounts.</p>
                </div>
              </div>
              <a href="https://paypal.me/PriyaRangAcademy" target="_blank" className="w-full mt-8 bg-[#2563EB] text-white py-4 rounded-xl font-[1000] uppercase italic text-sm tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200">
                Pay via PayPal <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* CARD 2: UPI / ICICI */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="group relative">
            <div className="absolute inset-0 bg-[#F59E0B] rounded-[2.5rem] -rotate-2 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative h-full bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-between items-center text-center">
              <div className="space-y-6 w-full">
                <div className="w-16 h-16 bg-[#F59E0B]/10 rounded-2xl flex items-center justify-center mx-auto">
                  <QrCode className="w-8 h-8 text-[#F59E0B]" />
                </div>
                <div>
                  <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic">UPI Transfer</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">India Local Payments</p>
                </div>
                
                <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100">
                  <p className="text-[10px] font-black text-[#F59E0B] uppercase mb-2">Use UPI ID</p>
                  <div className="flex items-center justify-between bg-white p-3 rounded-lg border border-orange-100">
                    <code className="text-[11px] font-bold text-slate-700">9900514272.eazypay@icici</code>
                    <button onClick={() => copyToClipboard("9900514272.eazypay@icici", "upi")}>
                      {copiedField === 'upi' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                    </button>
                  </div>
                </div>
              </div>
              
              {/* UPDATED BUTTON TO TRIGGER MODAL */}
              <button 
                onClick={() => setIsQrOpen(true)}
                className="w-full mt-8 bg-slate-900 text-white py-4 rounded-xl font-[1000] uppercase italic text-sm tracking-widest flex items-center justify-center gap-2 shadow-xl hover:bg-black transition-colors"
              >
                Scan QR Code <Zap className="w-4 h-4 text-yellow-400" />
              </button>
            </div>
          </motion.div>

          {/* CARD 3: BANK TRANSFER */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} viewport={{ once: true }} className="group relative">
            <div className="absolute inset-0 bg-slate-800 rounded-[2.5rem] rotate-1 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative h-full bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl flex flex-col justify-between items-center text-center">
              <div className="space-y-6 w-full text-left">
                <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Landmark className="w-8 h-8 text-slate-800" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic">Direct Wire</h3>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Bank Transfer (USD)</p>
                </div>
                <div className="space-y-2">
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                    <div><p className="text-[8px] font-black text-slate-400 uppercase">Account Number</p><p className="text-xs font-bold text-slate-800 tracking-wider">{bankDetails.acc}</p></div>
                    <button onClick={() => copyToClipboard(bankDetails.acc, 'acc')}>{copiedField === 'acc' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-slate-300" />}</button>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                    <div><p className="text-[8px] font-black text-slate-400 uppercase">Routing Number</p><p className="text-xs font-bold text-slate-800 tracking-wider">{bankDetails.routing}</p></div>
                    <button onClick={() => copyToClipboard(bankDetails.routing, 'route')}>{copiedField === 'route' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-slate-300" />}</button>
                  </div>
                  <p className="text-[9px] text-center font-bold text-slate-400 italic">JPMorgan Chase & Co. • New York, NY</p>
                </div>
              </div>
              <div className="w-full mt-8 border-2 border-slate-100 text-slate-400 py-4 rounded-xl font-[1000] uppercase italic text-[10px] tracking-[0.2em] flex items-center justify-center gap-2">Business Checking Account</div>
            </div>
          </motion.div>
        </div>

        {/* --- FOOTER SAFETY --- */}
        <div className="mt-20 flex flex-col items-center gap-6">
          <div className="flex items-center gap-2 bg-slate-50 px-6 py-3 rounded-full border border-slate-100">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">SSL Secured • Encrypted Transactions</span>
          </div>
        </div>

      </div>

      {/* --- QR CODE MODAL OVERLAY --- */}
      <AnimatePresence>
        {isQrOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Background Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsQrOpen(false)}
              className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm"
            />
            
            {/* Modal Content */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-white w-full max-w-sm rounded-[3rem] p-8 shadow-2xl flex flex-col items-center"
            >
              <button 
                onClick={() => setIsQrOpen(false)}
                className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
              >
                <X className="w-5 h-5 text-slate-600" />
              </button>

              <div className="text-center mb-6 pt-4">
                <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic leading-none">Scan to Pay</h3>
                <p className="text-[10px] font-black text-[#F59E0B] uppercase tracking-widest mt-2">Priyarang Chess Academy</p>
              </div>

              {/* THE ACTUAL IMAGE */}
              <div className="bg-white p-4 rounded-3xl border-4 border-slate-50 shadow-inner mb-6">
                <img 
                  src="/qr.jpeg" // Make sure you put your cropped QR image in /public folder
                  alt="ICICI UPI QR Code"
                  className="w-64 h-64 object-contain rounded-xl"
                />
              </div>

              <p className="text-[10px] font-bold text-slate-400 uppercase text-center max-w-[200px]">
                Open GPay, PhonePe, or any UPI app to scan
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default PaymentLinksPage;