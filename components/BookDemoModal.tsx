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
  MessageCircle 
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
    experience: "beginner",
    preferredTiming: "",
    referralSource: "", 
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | "validation_error" | null>(null);
  const [isEmailSent, setIsEmailSent] = useState(false);

  if (!isOpen) return null;

  // Comprehensive Validation Function
  const validateForm = () => {
    const { studentName, parentName, email, phone, age, preferredTiming, referralSource } = formData;
    
    // 1. Check if any field is empty
    if (!studentName || !parentName || !email || !phone || !age || !preferredTiming || !referralSource) {
      alert("Please fill in all mandatory fields before submitting.");
      return false;
    }

    // 2. Email Validation (Regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    // 3. Phone Validation (Checks for at least 10 digits, allows + prefix)
    const phoneCleaned = phone.replace(/\s/g, ""); // remove spaces for check
    const phoneRegex = /^\+?[0-9]{10,14}$/;
    if (!phoneRegex.test(phoneCleaned)) {
      alert("Please enter a valid phone number (e.g., +91 99000 00000).");
      return false;
    }

    // 4. Age Check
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

    const whatsappMessage = `*Demo- PriyaRang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Student Name:* ${formData.studentName}%0A` +
      `*Parent Name:* ${formData.parentName}%0A` +
      `*Age:* ${formData.age}%0A` +
      `*Level:* ${formData.experience}%0A` +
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
        setIsEmailSent(true);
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
              <p className="text-slate-500 text-xs md:text-sm font-bold">Start your child's grandmaster journey today.</p>
            </div>
            
            <button onClick={closeDemoModal} className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white border border-slate-200 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-sm group shrink-0">
              <X className="w-5 h-5 md:w-6 md:h-6 group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 md:p-10 overflow-y-auto no-scrollbar bg-white">
          <AnimatePresence mode="wait">
            {isEmailSent ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 flex flex-col items-center text-center space-y-4"
              >
                <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="text-2xl md:text-3xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter">
                  Message sent successfully.
                </h3>
                <p className="text-slate-500 font-bold uppercase text-xs md:text-sm tracking-widest">
                  We’ll get back to you soon.
                </p>
                <button 
                  onClick={closeDemoModal}
                  className="mt-6 px-8 py-3 bg-[#1A1A1A] text-white rounded-xl font-bold uppercase italic hover:bg-slate-800 transition-colors"
                >
                  Close Window
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleEmailSubmit} className="space-y-5 md:space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                  <div className="space-y-1.5">
                     <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Student Name *</label>
                     <EditorialInput 
                        placeholder="Enter full name" 
                        value={formData.studentName}
                        onChange={(e: any) => setFormData({...formData, studentName: e.target.value})}
                      />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Parent Name *</label>
                     <EditorialInput 
                        placeholder="Enter guardian name" 
                        value={formData.parentName}
                        onChange={(e: any) => setFormData({...formData, parentName: e.target.value})}
                      />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
                  <div className="space-y-1.5">
                     <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Email Address *</label>
                     <EditorialInput 
                        type="email"
                        placeholder="name@email.com" 
                        value={formData.email}
                        onChange={(e: any) => setFormData({...formData, email: e.target.value})}
                      />
                  </div>
                  <div className="space-y-1.5">
                     <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Whatsapp Preferred *</label>
                     <EditorialInput 
                        type="tel"
                        placeholder="+91 00000 00000" 
                        value={formData.phone}
                        onChange={(e: any) => setFormData({...formData, phone: e.target.value})}
                      />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 md:gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Student Age (4-16) *</label>
                    <EditorialInput 
                      type="number" 
                      placeholder="e.g. 8" 
                      value={formData.age}
                      onChange={(e: any) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Preferred Timing *</label>
                    <EditorialInput 
                      placeholder="e.g. Weekends 5pm" 
                      value={formData.preferredTiming}
                      onChange={(e: any) => setFormData({...formData, preferredTiming: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">Chess Level *</label>
                  <div className="relative">
                    <select 
                      className="w-full px-4 md:px-6 py-3.5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm outline-none appearance-none cursor-pointer text-slate-700"
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                    >
                      <option value="basic">Basic (0 - 500)</option>
                      <option value="beginner">Beginner (500 - 700)</option>
                      <option value="intermediate">Intermediate (1300+)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 pl-1">How did you hear about us? *</label>
                  <div className="relative">
                    <select 
                      className="w-full px-4 md:px-6 py-3.5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm outline-none appearance-none cursor-pointer text-slate-700"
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
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                      <ChevronDown className="w-4 h-4" />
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
                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="flex-1 bg-[#25D366] text-white font-[1000] uppercase italic py-4 rounded-xl md:rounded-2xl transition-all shadow-xl shadow-green-900/10 hover:opacity-90 active:scale-95 flex items-center justify-center gap-3 text-xs md:text-sm"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Book via Whatsapp
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 bg-[#F59E0B] text-white font-[1000] uppercase italic py-4 rounded-xl md:rounded-2xl transition-all shadow-xl shadow-orange-900/20 hover:bg-[#2563EB] active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 text-xs md:text-sm"
                    >
                      {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                        <>
                          <Mail className="w-4 h-4 md:w-5 md:h-5" />
                          Book via Email
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-center gap-2 md:gap-3 pt-1">
                    <ShieldCheck className="w-3.5 h-3.5 md:w-4 md:h-4 text-[#F59E0B]" />
                    <p className="text-[8px] md:text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">
                      Verified FIDE Rated Trainers • Est. 2010
                    </p>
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
    className="w-full px-4 md:px-6 py-3.5 md:py-4 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-xs md:text-sm outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] transition-all placeholder:text-slate-300 text-slate-700"
  />
);