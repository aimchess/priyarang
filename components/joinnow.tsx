"use client";

import React, { useState } from "react";
import { 
  X, 
  CheckCircle, 
  Loader2, 
  ShieldCheck, 
  ArrowRight, 
  AlertCircle, 
  Calendar, 
  ChevronDown,
  MessageCircle,
  Mail,
  Trophy,
  Users,
  Globe
} from "lucide-react";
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
    country: "", // New Field
    experience: "", // Chess Level
    classType: "Group Batch", // 1:1 or Batch (Default: Batch)
    preferredTiming: "",
    referralSource: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | "validation_error" | null>(null);

  if (!isJoinOpen) return null;

  // COMPREHENSIVE VALIDATION
  const validateForm = () => {
    const { 
      studentName, parentName, email, phone, age, 
      country, experience, classType, preferredTiming, referralSource 
    } = formData;
    
    // Check for empty fields
    if (!studentName || !parentName || !email || !phone || !age || !country || !experience || !classType || !preferredTiming || !referralSource) {
      alert("Please fill in all fields (including Level, Country, and Class Type) before submitting.");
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
      alert("Please enter a valid phone number.");
      return false;
    }

    // Age Check
    const ageValue = parseInt(age);
    if (ageValue < 4 || ageValue > 16 || isNaN(ageValue)) {
      setSubmitStatus("age_error");
      alert("Student Age must be between 4 and 16 years.");
      return false;
    }
    
    return true;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const whatsappMessage = `*Enrollment - PriyaRang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Student Name:* ${formData.studentName}%0A` +
      `*Parent Name:* ${formData.parentName}%0A` +
      `*Age:* ${formData.age}%0A` +
      `*Country:* ${formData.country}%0A` +
      `*Chess Level:* ${formData.experience}%0A` +
      `*Interested In:* ${formData.classType}%0A` +
      `*Class Timing:* ${formData.preferredTiming}%0A` + 
      `*Contact:* ${formData.phone}%0A` +
      `*Heard From:* ${formData.referralSource}%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/+919900514272?text=${whatsappMessage}`;
    window.open(whatsappUrl, "_blank");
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
          ...formData, 
          formType: "Join Form" 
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
      alert("Network error. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-[#0F172A]/95 backdrop-blur-md flex items-center justify-center z-[110] p-3 sm:p-6 font-sans">
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[2rem] sm:rounded-[3rem] w-full max-w-2xl relative shadow-2xl flex flex-col max-h-[calc(100dvh-40px)] overflow-hidden"
      >
        
        {/* Header */}
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50 shrink-0">
          <div className="relative z-10 flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Official Enrollment</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-[1000] text-slate-900 uppercase italic leading-none tracking-tighter">
                Join <span className="text-blue-600">Academy.</span>
              </h3>
              <p className="text-slate-500 text-xs md:text-sm font-bold">Secure your spot in our upcoming batch.</p>
            </div>
            
            <button onClick={closeJoinModal} className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-8 overflow-y-auto no-scrollbar bg-white flex-1">
          {submitStatus === "success" ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6"><CheckCircle className="w-10 h-10 text-emerald-600" /></div>
              <h3 className="text-2xl font-[1000] text-slate-900 uppercase italic tracking-tighter mb-2">Message sent successfully.</h3>
              <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">We’ll get back to you soon.</p>
              <button onClick={closeJoinModal} className="mt-8 bg-slate-900 text-white px-8 py-4 rounded-2xl font-[1000] uppercase italic text-sm transition-all active:scale-95">Close Window</button>
            </motion.div>
          ) : (
            <form className="space-y-4 md:space-y-5">
              
              {/* Names Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Name *</label>
                   <JoinInput placeholder="Student Name" value={formData.studentName} onChange={(e: any) => setFormData({...formData, studentName: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Parent Name *</label>
                   <JoinInput placeholder="Parent Name" value={formData.parentName} onChange={(e: any) => setFormData({...formData, parentName: e.target.value})} />
                </div>
              </div>

              {/* Email & Phone Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address *</label>
                   <JoinInput type="email" placeholder="Email Address" value={formData.email} onChange={(e: any) => setFormData({...formData, email: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number *</label>
                   <JoinInput type="tel" placeholder="Whatsapp Preferred" value={formData.phone} onChange={(e: any) => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              {/* Age & Country Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Age *</label>
                   <JoinInput type="number" placeholder="4-16" value={formData.age} onChange={(e: any) => setFormData({...formData, age: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Country *</label>
                   <div className="relative">
                    <JoinInput placeholder="e.g. India, USA" value={formData.country} onChange={(e: any) => setFormData({...formData, country: e.target.value})} />
                    <Globe className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                   </div>
                </div>
              </div>

              {/* Chess Level & Class Type Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Current Level *</label>
                   <div className="relative">
                    <select 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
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
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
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

              {/* Timing & Referral Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1 text-blue-600">Class Timing *</label>
                   <JoinInput placeholder="e.g. Mon/Wed 6PM" value={formData.preferredTiming} onChange={(e: any) => setFormData({...formData, preferredTiming: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">How did you hear? *</label>
                   <div className="relative">
                    <select 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
                      value={formData.referralSource}
                      onChange={(e) => setFormData({...formData, referralSource: e.target.value})}
                    >
                      <option value="" disabled>Select Source</option>
                      <option value="Reference">Reference</option>
                      <option value="Instagram">Instagram</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Google">Google / Website</option>
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button type="button" onClick={handleWhatsAppSubmit} className="w-full bg-[#25D366] text-white font-[1000] uppercase italic py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 text-xs md:text-sm transition-all">
                    <MessageCircle className="w-5 h-5" /> Join via Whatsapp
                  </button>
                  <button type="button" disabled={isSubmitting} onClick={handleEmailSubmit} className="w-full bg-blue-600 text-white font-[1000] uppercase italic py-4 rounded-2xl shadow-xl hover:bg-slate-900 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 text-xs md:text-sm transition-all">
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Mail className="w-5 h-5" /> Join via Email <ArrowRight className="w-4 h-4 ml-1" /></>}
                  </button>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-3 opacity-60">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <p className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Secure Enrollment • Verified Academy</p>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

const JoinInput = ({ className, ...props }: any) => (
  <input 
    {...props}
    className={`w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-blue-500/10 focus:bg-white focus:border-blue-500 transition-all placeholder:text-slate-300 text-slate-700 ${className}`}
  />
);