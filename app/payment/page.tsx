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
  X,
  Globe,
  User,
  Info,
  Building2
} from 'lucide-react';

const PaymentLinksPage: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [isQrOpen, setIsQrOpen] = useState(false);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const bankAccounts = [
    {
      id: "usd",
      currency: "USD (USA)",
      bank: "JPMorgan Chase & Co.",
      acc: "20000045902265",
      fields: [
        { label: "Routing (ACH)", value: "028000024" },
        { label: "Account Type", value: "Business Checking" }
      ],
      address: "383 Madison Ave, New York, NY 10179, USA",
      color: "bg-slate-900"
    },
    {
      id: "aud",
      currency: "AUD (Australia)",
      bank: "BC Payments",
      acc: "047560542",
      fields: [
        { label: "BSB Code", value: "252000" },
        { label: "Account Type", value: "Business Checking" }
      ],
      address: "Level 11/10 Carrington St, Sydney NSW 2000, Australia",
      color: "bg-emerald-900"
    },
    {
      id: "eur",
      currency: "EUR (Europe)",
      bank: "Banking Circle S.A.",
      acc: "DE91202208000047560542",
      fields: [
        { label: "SWIFT/BIC", value: "SXPYDEHH" },
        { label: "Account Type", value: "Business Checking" }
      ],
      address: "Maximilianstraße 54, 80538 München, Germany",
      color: "bg-indigo-900"
    },
    {
      id: "cad",
      currency: "CAD (Canada)",
      bank: "Digital Commerce Bank",
      acc: "951927474",
      fields: [
        { label: "Routing", value: "035210009" },
        { label: "Inst. / Transit", value: "352 / 10009" }
      ],
      address: "736 Meridian Road N.E, Calgary, Alberta, CA",
      color: "bg-red-900"
    },
    {
      id: "gbp",
      currency: "GBP (UK)",
      bank: "Banking Circle",
      acc: "47560542",
      fields: [
        { label: "Sort Code", value: "608382" },
        { label: "Account Type", value: "Business Checking" }
      ],
      address: "68 King William Street, London, EC4N 7HR, UK",
      color: "bg-cyan-900"
    }
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden font-sans min-h-screen">
      
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-[#2563EB]/5 blur-[80px] md:blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-[#F59E0B]/5 blur-[80px] md:blur-[120px] -z-10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* --- GST COMPLIANCE BANNER --- */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center mb-12">
          <div className="bg-amber-50 border border-amber-200 px-6 py-3 rounded-2xl flex items-center gap-3 shadow-sm">
            <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center shrink-0">
              <Info className="w-5 h-5 text-white" />
            </div>
            <p className="text-[11px] md:text-xs font-[1000] text-amber-900 uppercase tracking-widest leading-tight">
              Domestic Notice: <span className="underline decoration-amber-300 underline-offset-4">18% GST</span> is applicable on all domestic UPI transactions.
            </p>
          </div>
        </motion.div>

        {/* HEADER */}
        <div className="text-center space-y-6 mb-16">
          <div className="flex items-center justify-center gap-3">
            <div className="h-1 w-12 bg-[#2563EB]"></div>
            <span className="text-[#8B5E3C] font-black text-xs uppercase tracking-[0.4em]">Payment Portal</span>
            <div className="h-1 w-12 bg-[#F59E0B]"></div>
          </div>
          
          <h2 className="text-3xl md:text-5xl font-[1000] text-[#1A1A1A] leading-none uppercase italic tracking-tighter">
            Choose Your <br />
            <span className="text-[#F59E0B]">Payment</span> <span className="text-[#2563EB]">Method</span>
          </h2>
        </div>

        {/* TOP ROW: UPI & PAYPAL */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* 1. UPI TRANSFER */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="group relative">
            <div className="absolute inset-0 bg-[#F59E0B] rounded-[2.5rem] rotate-1 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative h-full bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl flex flex-col md:flex-row items-center gap-8">
                <div className="shrink-0">
                  <div className="w-20 h-20 bg-[#F59E0B]/10 rounded-3xl flex items-center justify-center mx-auto">
                    <QrCode className="w-10 h-10 text-[#F59E0B]" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left space-y-4 w-full">
                  <div>
                    <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic">UPI Transfer</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">India Local Payments</p>
                  </div>
                  <div className="bg-orange-50/50 p-3 rounded-xl border border-orange-100 flex items-center justify-between">
                    <code className="text-[11px] font-bold text-slate-700">9900514272.eazypay@icici</code>
                    <button onClick={() => copyToClipboard("9900514272.eazypay@icici", "upi")}>
                      {copiedField === 'upi' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-slate-400" />}
                    </button>
                  </div>
                  <button onClick={() => setIsQrOpen(true)} className="w-full bg-slate-900 text-white py-3 rounded-xl font-[1000] uppercase italic text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-colors">
                    Scan QR Code <Zap className="w-4 h-4 text-yellow-400" />
                  </button>
                </div>
            </div>
          </motion.div>

          {/* 2. PAYPAL */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="group relative">
            <div className="absolute inset-0 bg-[#2563EB] rounded-[2.5rem] -rotate-1 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative h-full bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-xl flex flex-col md:flex-row items-center gap-8">
                <div className="shrink-0">
                  <div className="w-20 h-20 bg-[#2563EB]/10 rounded-3xl flex items-center justify-center mx-auto">
                    <CreditCard className="w-10 h-10 text-[#2563EB]" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left space-y-4 w-full">
                  <div>
                    <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic">PayPal</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Foreign Currencies Only</p>
                  </div>
                  <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                    <p className="text-[10px] font-bold text-slate-700 uppercase flex items-center gap-2">
                       <Globe className="w-3 h-3"/> USD • EUR • CAD • GBP • AUD
                    </p>
                  </div>
                  <a href="https://paypal.me/PriyaRangAcademy" target="_blank" className="w-full bg-[#2563EB] text-white py-3 rounded-xl font-[1000] uppercase italic text-xs tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors">
                    Pay via PayPal <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
            </div>
          </motion.div>
        </div>

        {/* BANK ACCOUNTS SECTION */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <h3 className="text-xl font-[1000] text-slate-800 uppercase italic shrink-0">Direct Bank Transfers</h3>
            <div className="h-px w-full bg-slate-100"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bankAccounts.map((account, idx) => (
              <motion.div 
                key={account.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-lg hover:shadow-xl transition-shadow flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className={`p-3 rounded-2xl ${account.color}`}>
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">{account.currency}</span>
                  </div>

                  <div>
                    <p className="text-[8px] font-black text-slate-400 uppercase flex items-center gap-1"><User size={10}/> Beneficiary Name</p>
                    <p className="text-xs font-bold text-slate-800">PriyaRang Chess Academy</p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                    <div>
                      <p className="text-[8px] font-black text-slate-400 uppercase">Account Number</p>
                      <p className="text-xs font-bold text-slate-800 tracking-wider">{account.acc}</p>
                    </div>
                    <button onClick={() => copyToClipboard(account.acc, account.id + 'acc')} className="p-2 hover:bg-white rounded-lg transition-colors">
                      {copiedField === account.id + 'acc' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-slate-300" />}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {account.fields.map((field, fIdx) => (
                      <div key={fIdx} className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <p className="text-[8px] font-black text-slate-400 uppercase">{field.label}</p>
                        <p className="text-[10px] font-bold text-slate-800">{field.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
                    <p className="text-[8px] font-black text-slate-400 uppercase mb-1">Bank & Address</p>
                    <p className="text-[9px] font-bold text-slate-600 leading-tight uppercase">
                      {account.bank} <br />
                      {account.address}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FOOTER SAFETY */}
        <div className="mt-20 flex flex-col items-center gap-6">
          <div className="flex items-center gap-2 bg-slate-50 px-6 py-3 rounded-full border border-slate-100">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">SSL Secured • Encrypted Transactions</span>
          </div>
        </div>
      </div>

      {/* QR MODAL */}
      <AnimatePresence>
        {isQrOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsQrOpen(false)} className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white w-full max-w-sm rounded-[3rem] p-8 shadow-2xl flex flex-col items-center">
              <button onClick={() => setIsQrOpen(false)} className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"><X className="w-5 h-5 text-slate-600" /></button>
              <div className="text-center mb-6 pt-4">
                <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic leading-none">Scan to Pay</h3>
                <p className="text-[10px] font-black text-[#F59E0B] uppercase tracking-widest mt-2">Priyarang Chess Academy</p>
              </div>
              <div className="bg-white p-4 rounded-3xl border-4 border-slate-50 shadow-inner mb-6">
                <img src="/qr.jpeg" alt="ICICI UPI QR Code" className="w-64 h-64 object-contain rounded-xl" />
              </div>
              <div className="bg-amber-50 px-4 py-3 rounded-xl border border-amber-200 text-center">
                <p className="text-[9px] font-black text-amber-800 uppercase leading-relaxed">
                   Domestic Compliance: <br/> Total amount will include 18% GST
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PaymentLinksPage;
