"use client";

import React, { useState } from "react";
import { X, CheckCircle, Loader2, ShieldCheck, ArrowRight, AlertCircle, ChevronDown } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";
import { motion, AnimatePresence } from "framer-motion";

export default function BookDemoModal() {
  const { isOpen, closeDemoModal } = useDemoModal();
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    age: "",
    experience: "beginner",
    preferredTiming: "",
    referralSource: "", 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const ageValue = parseInt(formData.age);
    if (ageValue < 4 || ageValue > 16) {
      setSubmitStatus("age_error");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Updated WhatsApp message (removed question field)
    const whatsappMessage = `*New Demo Booking - Priyarang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Student Name:* ${formData.studentName}%0A` +
      `*Parent Name:* ${formData.parentName}%0A` +
      `*Age:* ${formData.age}%0A` +
      `*Level:* ${formData.experience}%0A` +
      `*Timing:* ${formData.preferredTiming}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Heard From:* ${formData.referralSource || "Not Specified"}%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/+919900514272?text=${whatsappMessage}`;

    try {
      await fetch("https://script.google.com/macros/s/AKfycbwPBxWXpnQ4ywqrdfmKvfFi7g5Uu6hjmaTFVDE5EiMI0YEyqjRNTCxionf65Q5Zqlg/exec", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, timestamp: new Date().toISOString() }),
      });

      setSubmitStatus("success");
      window.open(whatsappUrl, "_blank");

      setTimeout(() => {
        closeDemoModal();
        setSubmitStatus(null);
        setFormData({ 
          studentName: "", 
          parentName: "", 
          email: "", 
          phone: "", 
          age: "", 
          experience: "beginner", 
          preferredTiming: "",
          referralSource: "" 
        });
      }, 2000);
    } catch (err) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#1A1A1A]/95 backdrop-blur-md flex items-center justify-center z-[100] p-3 sm:p-6 font-sans">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        className="bg-white rounded-[2rem] sm:rounded-[3rem] w-full max-w-xl relative shadow-[0px_40px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col max-h-[calc(100dvh-40px)] overflow-hidden border border-white/20"
      >
        
        {/* Header Section */}
        <div className="p-6 md:p-10 border-b border-slate-100 relative overflow-hidden bg-slate-50 shrink-0">
          <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-[#2563EB]/5 rounded-bl-full -z-0" />
          
          <div className="relative z-10 flex items-start justify-between">
            <div className="space-y-1.5 md:space-y-2">
              <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[#8B5E3C]">Enrollment Open</span>
              </div>
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-[1000] text-[#1A1A1A] uppercase italic leading-none tracking-tighter">
                Free <span className="text-[#2563EB]">Demo.</span>
              </h3>
              <p className="text-slate-500 text-xs md:text-sm font-bold">Start your child's Grandmaster journey today.</p>
            </div>
            
            <button onClick={closeDemoModal} className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white border border-slate-200 flex items-center justify-center hover:bg-[#F59E0B] hover:text-white hover:border-[#F59E0B] transition-all shadow-sm group shrink-0">
              <X className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-10 overflow-y-auto no-scrollbar bg-white">
          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              <div className="space-y-1.5">
                 <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Student Name</label>
                 <EditorialInput 
                    placeholder="Enter full name" 
                    required 
                    value={formData.studentName}
                    onChange={(e: any) => setFormData({...formData, studentName: e.target.value})}
                  />
              </div>
              <div className="space-y-1.5">
                 <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Parent Name</label>
                 <EditorialInput 
                    placeholder="Enter guardian name" 
                    required 
                    value={formData.parentName}
                    onChange={(e: any) => setFormData({...formData, parentName: e.target.value})}
                  />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
              <div className="space-y-1.5">
                 <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Email Address</label>
                 <EditorialInput 
                    type="email"
                    placeholder="name@email.com" 
                    required 
                    value={formData.email}
                    onChange={(e: any) => setFormData({...formData, email: e.target.value})}
                  />
              </div>
              <div className="space-y-1.5">
                 <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Phone Number</label>
                 <EditorialInput 
                    type="tel"
                    placeholder="+91 00000 00000" 
                    required 
                    value={formData.phone}
                    onChange={(e: any) => setFormData({...formData, phone: e.target.value})}
                  />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 md:gap-5">
              <div className="space-y-1.5">
                <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Child's Age (4-16)</label>
                <EditorialInput 
                  type="number" 
                  placeholder="e.g. 8" 
                  min="4"
                  max="16"
                  required
                  value={formData.age}
                  onChange={(e: any) => setFormData({...formData, age: e.target.value})}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Preferred Timing</label>
                <EditorialInput 
                  placeholder="e.g. Weekends 5pm" 
                  required
                  value={formData.preferredTiming}
                  onChange={(e: any) => setFormData({...formData, preferredTiming: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Chess Level & Rating</label>
              <div className="relative">
                <select 
                  className="w-full px-4 md:px-6 py-3.5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] transition-all appearance-none cursor-pointer text-slate-700"
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                >
                  <option value="basic">Basic (0 - 500)</option>
                  <option value="beginner">Beginner (500 - 700)</option>
                  <option value="novice">Novice (700 - 1000)</option>
                  <option value="transitional">Transitional (1000 - 1300)</option>
                  <option value="intermediate">Intermediate (1300 - 1600)</option>
                  <option value="advanced">Advanced (1600 - 1900)</option>
                  <option value="expert">Expert (1900 - 2200)</option>
                  <option value="master">Master (Above 2200)</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">How did you hear about us?</label>
              <div className="relative">
                <select 
                  required
                  className="w-full px-4 md:px-6 py-3.5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] transition-all appearance-none cursor-pointer text-slate-700"
                  value={formData.referralSource}
                  onChange={(e) => setFormData({...formData, referralSource: e.target.value})}
                >
                  <option value="" disabled>--Select the Field--</option>
                  <option value="Reference">Reference</option>
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                  <option value="Google / Website">Google / Website</option>
                  <option value="Academy Center">Academy Center</option>
                  <option value="Other">Other</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <AnimatePresence>
                {submitStatus === "age_error" && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-3 md:p-4 bg-red-50 text-red-700 rounded-xl md:rounded-2xl flex items-center gap-3 font-bold text-[11px] md:text-sm border border-red-100">
                    <AlertCircle className="w-5 h-5 shrink-0" /> Age must be between 4 and 16 years.
                  </motion.div>
                )}
                {submitStatus === "success" && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-3 md:p-4 bg-emerald-50 text-emerald-700 rounded-xl md:rounded-2xl flex items-center gap-3 font-bold text-[11px] md:text-sm border border-emerald-100">
                    <CheckCircle className="w-5 h-5 shrink-0" /> Booking Success! Opening WhatsApp...
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#F59E0B] text-white font-[1000] uppercase italic py-4 md:py-6 rounded-xl md:rounded-[2rem] transition-all shadow-xl shadow-orange-900/20 hover:bg-[#2563EB] hover:scale-[1.01] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 md:gap-4 text-xs md:text-base"
              >
                {isSubmitting ? <Loader2 className="w-5 h-5 md:w-6 md:h-6 animate-spin" /> : (
                  <>
                    Confirm & Message Academy
                    <ArrowRight className="w-5 h-5 md:w-6 md:h-6" />
                  </>
                )}
              </button>
            </div>
            
            <div className="flex items-center justify-center gap-2 md:gap-3 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#F59E0B]" />
                <p className="text-[8px] md:text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">
                  Verified FIDE Rated Trainers • Est. 2010
                </p>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

const EditorialInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    {...props}
    className="w-full px-4 md:px-6 py-3.5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] transition-all placeholder:text-slate-300 text-slate-700"
  />
);