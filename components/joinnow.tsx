"use client";

import React, { useState } from "react";
import { X, CheckCircle, Loader2, ShieldCheck, ArrowRight, AlertCircle, Calendar, ChevronDown } from "lucide-react";
import { useJoinModal } from "@/src/context/JoinContext";
import { motion, AnimatePresence } from "framer-motion";

export default function JoinNowModal() {
  const { isJoinOpen, closeJoinModal } = useJoinModal();
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    email: "",
    phone: "",
    age: "",
    experience: "beginner",
    preferredTiming: "",
    referralSource: "", // Replaced questions with referralSource
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | null>(null);

  if (!isJoinOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const ageValue = parseInt(formData.age);
    if (ageValue < 4 || ageValue > 16) {
      setSubmitStatus("age_error");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    const whatsappMessage = `*New Enrollment Application - Priyarang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Student Name:* ${formData.studentName}%0A` +
      `*Parent Name:* ${formData.parentName}%0A` +
      `*Age:* ${formData.age}%0A` +
      `*Current Level:* ${formData.experience}%0A` +
      `*CLASS TIMING:* ${formData.preferredTiming}%0A` + 
      `*Contact:* ${formData.phone}%0A` +
      `*Heard From:* ${formData.referralSource || "Not Specified"}%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/+919900514272?text=${whatsappMessage}`;

    try {
      await fetch("YOUR_GOOGLE_SCRIPT_URL", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, type: "Enrollment", timestamp: new Date().toISOString() }),
      });

      setSubmitStatus("success");
      window.open(whatsappUrl, "_blank");

      setTimeout(() => {
        closeJoinModal();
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
    <div className="fixed inset-0 bg-[#0F172A]/95 backdrop-blur-md flex items-center justify-center z-[110] p-3 sm:p-6 font-sans">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[2rem] sm:rounded-[3rem] w-full max-w-xl relative shadow-2xl flex flex-col max-h-[calc(100dvh-40px)] overflow-hidden"
      >
        
        {/* Header */}
        <div className="p-6 md:p-10 border-b border-slate-100 bg-slate-50 shrink-0">
          <div className="relative z-10 flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Official Enrollment</span>
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-[1000] text-slate-900 uppercase italic leading-none tracking-tighter">
                Join <span className="text-blue-600">Academy.</span>
              </h3>
              <p className="text-slate-500 text-xs md:text-sm font-bold">Secure your spot in our upcoming batch.</p>
            </div>
            
            <button onClick={closeJoinModal} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="p-6 md:p-10 overflow-y-auto no-scrollbar">
          <form onSubmit={handleSubmit} className="space-y-5">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Student Name</label>
                 <JoinInput placeholder="Student Name" required value={formData.studentName} onChange={(e: any) => setFormData({...formData, studentName: e.target.value})} />
              </div>
              <div className="space-y-1.5">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Parent Name</label>
                 <JoinInput placeholder="Parent Name" required value={formData.parentName} onChange={(e: any) => setFormData({...formData, parentName: e.target.value})} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Contact Number</label>
                 <JoinInput type="tel" placeholder="WhatsApp Number" required value={formData.phone} onChange={(e: any) => setFormData({...formData, phone: e.target.value})} />
              </div>
              <div className="space-y-1.5">
                 <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Child's Age</label>
                 <JoinInput type="number" placeholder="Age (4-16)" required value={formData.age} onChange={(e: any) => setFormData({...formData, age: e.target.value})} />
              </div>
            </div>

            {/* PREFERRED TIMING */}
            <div className="space-y-1.5 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600">
                <Calendar size={12} /> Preferred Class Timing
              </label>
              <JoinInput 
                placeholder="e.g. Tue/Thu 6:00 PM or Weekends" 
                required 
                className="bg-white border-blue-200 focus:ring-blue-500"
                value={formData.preferredTiming} 
                onChange={(e: any) => setFormData({...formData, preferredTiming: e.target.value})} 
              />
              <p className="text-[9px] text-blue-400 font-bold italic">*We will try to match your preference based on slot availability.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {/* Current Level */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Current Chess Level</label>
                <div className="relative">
                  <select 
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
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
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Referral Source Dropdown (NEW) */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">How did you hear about us?</label>
                <div className="relative">
                  <select 
                    required
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
                    value={formData.referralSource}
                    onChange={(e) => setFormData({...formData, referralSource: e.target.value})}
                  >
                    <option value="" disabled>--Select--</option>
                    <option value="Reference">Reference</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Google / Website">Google / Website</option>
                    <option value="Academy Center">Academy Center</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="pt-2">
              <AnimatePresence>
                {submitStatus === "age_error" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-4 bg-red-50 text-red-700 rounded-2xl text-xs font-bold border border-red-100 flex items-center gap-2">
                    <AlertCircle size={16} /> Age must be between 4 and 16 years.
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white font-[1000] uppercase italic py-5 rounded-[2rem] transition-all shadow-xl hover:bg-slate-900 flex items-center justify-center gap-4 text-sm"
              >
                {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : (
                  <>Complete Registration <ArrowRight className="w-5 h-5" /></>
                )}
              </button>
            </div>
            
            <div className="flex items-center justify-center gap-3">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">
                  Secure Enrollment • Instant Confirmation
                </p>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

const JoinInput = ({ className, ...props }: any) => (
  <input 
    {...props}
    className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white focus:border-blue-500 transition-all placeholder:text-slate-300 text-slate-700 ${className}`}
  />
);