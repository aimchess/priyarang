"use client";

import React, { useState } from "react";
import { 
  X, 
  CheckCircle, 
  Loader2, 
  ShieldCheck, 
  ArrowRight, 
  AlertCircle, 
  ChevronDown, 
  Mail, 
  MessageCircle,
  Trophy,
  Users,
  Globe,
  Calendar
} from "lucide-react";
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
    country: "", // New Field
    experience: "", // Chess Level (Mapped to your 8-level image)
    classType: "Group Batch", // New Field (Default: Batch)
    preferredTiming: "",
    referralSource: "", 
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | "validation_error" | null>(null);

  if (!isOpen) return null;

  // Comprehensive Validation Function
  const validateForm = () => {
    const { 
      studentName, parentName, email, phone, age, 
      country, experience, classType, preferredTiming, referralSource 
    } = formData;
    
    // Check for empty fields
    if (!studentName || !parentName || !email || !phone || !age || !country || !experience || !classType || !preferredTiming || !referralSource) {
      alert("Please fill in all mandatory fields (including Level, Country, and Class Type) before submitting.");
      return false;
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    // Phone Validation
    const phoneCleaned = phone.replace(/\s/g, "");
    const phoneRegex = /^\+?[0-9]{10,14}$/;
    if (!phoneRegex.test(phoneCleaned)) {
      alert("Please enter a valid phone number (at least 10 digits).");
      return false;
    }

    // Age Check
    const ageValue = parseInt(age);
    if (ageValue < 4 || ageValue > 16 || isNaN(ageValue)) {
      setSubmitStatus("age_error");
      alert("Student age must be between 4 and 16 years.");
      return false;
    }
    
    return true;
  };

  const handleWhatsApp = () => {
    if (!validateForm()) return;

    const whatsappMessage = `*Free Demo - PriyaRang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Student Name:* ${formData.studentName}%0A` +
      `*Parent Name:* ${formData.parentName}%0A` +
      `*Age:* ${formData.age}%0A` +
      `*Country:* ${formData.country}%0A` +
      `*Level:* ${formData.experience}%0A` +
      `*Class Type:* ${formData.classType}%0A` +
      `*Timing:* ${formData.preferredTiming}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Heard From:* ${formData.referralSource}%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/+919900514272?text=${whatsappMessage}`;
    window.open(whatsappUrl, "_blank");
    closeDemoModal();
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "Demo Booking",
          ...formData
        }),
      });

      if (response.ok) {
        setSubmitStatus("success");
      } else {
        setSubmitStatus("error");
        alert("Something went wrong. Please try again or use WhatsApp.");
      }
    } catch (err) {
      setSubmitStatus("error");
      alert("Connection error. Please check your internet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#1A1A1A]/95 backdrop-blur-md flex items-center justify-center z-[100] p-3 sm:p-6 font-sans">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="bg-white rounded-[2rem] sm:rounded-[3rem] w-full max-w-2xl relative shadow-2xl flex flex-col max-h-[calc(100dvh-40px)] overflow-hidden border border-white/20"
      >
        
        {/* Header Section */}
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50 shrink-0">
          <div className="relative z-10 flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-blue-600">Trial Reservation</span>
              </div>
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-[1000] text-[#1A1A1A] uppercase italic leading-none tracking-tighter">
                Free <span className="text-[#2563EB]">Demo.</span>
              </h3>
              <p className="text-slate-500 text-xs md:text-sm font-bold">Start your child's grandmaster journey today.</p>
            </div>
            
            <button onClick={closeDemoModal} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 overflow-y-auto no-scrollbar bg-white flex-1">
          <AnimatePresence mode="wait">
            {submitStatus === "success" ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-12 flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4"><CheckCircle className="w-10 h-10 text-emerald-600" /></div>
                <h3 className="text-2xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter">Booking Successful!</h3>
                <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">We’ll get back to you soon.</p>
                <button onClick={closeDemoModal} className="mt-6 px-8 py-3 bg-[#1A1A1A] text-white rounded-xl font-bold uppercase italic transition-all active:scale-95">Close Window</button>
              </motion.div>
            ) : (
              <form onSubmit={handleEmailSubmit} className="space-y-4 md:space-y-5">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Name *</label>
                     <EditorialInput placeholder="Full Name" value={formData.studentName} onChange={(e: any) => setFormData({...formData, studentName: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Parent Name *</label>
                     <EditorialInput placeholder="Parent Name" value={formData.parentName} onChange={(e: any) => setFormData({...formData, parentName: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address *</label>
                     <EditorialInput type="email" placeholder="Email Address" value={formData.email} onChange={(e: any) => setFormData({...formData, email: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number *</label>
                     <EditorialInput type="tel" placeholder="WhatsApp Preferred" value={formData.phone} onChange={(e: any) => setFormData({...formData, phone: e.target.value})} />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Age *</label>
                    <EditorialInput type="number" placeholder="4-16" value={formData.age} onChange={(e: any) => setFormData({...formData, age: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Country *</label>
                    <div className="relative">
                      <EditorialInput placeholder="India, USA etc." value={formData.country} onChange={(e: any) => setFormData({...formData, country: e.target.value})} />
                      <Globe className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Chess Level *</label>
                    <div className="relative">
                      <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer text-slate-700 focus:border-[#2563EB] transition-all"
                        value={formData.experience}
                        onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      >
                        <option value="" disabled>Select Level</option>
                        <option value="Level 1: Basic (0-500)">Level 1: Basic (0-500)</option>
                        <option value="Level 2: Beginner (500-700)">Level 2: Beginner (500-700)</option>
                        <option value="Level 3: Novice (700-1000)">Level 3: Novice (700-1000)</option>
                        <option value="Level 4: Transitional (1000-1300)">Level 4: Transitional (1000-1300)</option>
                        <option value="Level 5: Intermediate (1300-1600)">Level 5: Intermediate (1300-1600)</option>
                        <option value="Level 6: Advanced (1600-1900)">Level 6: Advanced (1600-1900)</option>
                        <option value="Level 7: Expert (1900-2200)">Level 7: Expert (1900-2200)</option>
                        <option value="Level 8: Master (Above 2200)">Level 8: Master (Above 2200)</option>
                      </select>
                      <Trophy className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Class Type *</label>
                    <div className="relative">
                      <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer text-slate-700 focus:border-[#2563EB] transition-all"
                        value={formData.classType}
                        onChange={(e) => setFormData({...formData, classType: e.target.value})}
                      >
                        <option value="Group Batch">Group Batch (Regular)</option>
                        <option value="1:1 Individual Class">1:1 Individual Class</option>
                      </select>
                      <Users className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-blue-600 ml-1">Preferred Timing *</label>
                    <div className="relative">
                      <EditorialInput placeholder="e.g. Weekends 5pm" value={formData.preferredTiming} onChange={(e: any) => setFormData({...formData, preferredTiming: e.target.value})} />
                      <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">How did you hear? *</label>
                    <div className="relative">
                      <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer text-slate-700 focus:border-[#2563EB] transition-all"
                        value={formData.referralSource}
                        onChange={(e) => setFormData({...formData, referralSource: e.target.value})}
                      >
                        <option value="" disabled>Select Source</option>
                        <option value="Reference">Reference</option>
                        <option value="Instagram">Instagram</option>
                        <option value="Facebook">Facebook</option>
                        <option value="Google / Website">Google / Website</option>
                        <option value="Other">Other</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <AnimatePresence>
                    {submitStatus === "age_error" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-4 p-3 bg-red-50 text-red-700 rounded-xl flex items-center gap-3 font-bold text-xs border border-red-100">
                        <AlertCircle className="w-4 h-4" /> Age must be between 4 and 16 years.
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button type="button" onClick={handleWhatsApp} className="flex-1 bg-[#25D366] text-white font-[1000] uppercase italic py-4 rounded-2xl transition-all shadow-xl shadow-green-900/10 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 text-xs md:text-sm">
                      <MessageCircle className="w-5 h-5" /> Book via Whatsapp
                    </button>
                    <button type="submit" disabled={isSubmitting} className="flex-1 bg-blue-600 text-white font-[1000] uppercase italic py-4 rounded-2xl transition-all shadow-xl shadow-blue-900/20 hover:bg-slate-900 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 text-xs md:text-sm">
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Mail className="w-5 h-5" /> Book via Email <ArrowRight className="w-4 h-4 ml-1" /></>}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-center gap-2 pt-1 opacity-60">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                    <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest text-center">Verified FIDE Rated Trainers • Global Academy</p>
                </div>
              </form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

const EditorialInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    {...props}
    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-[#2563EB]/10 focus:bg-white focus:border-[#2563EB] transition-all placeholder:text-slate-300 text-slate-700"
  />
);