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
    country: "India", 
    experience: "", 
    classType: "Group Class", 
    preferredTiming: "",
    referralSource: "", 
    agreedToTerms: false,
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | "validation_error" | null>(null);

  if (!isOpen) return null;

  const validateForm = () => {
    const { 
      studentName, parentName, email, phone, age, 
      country, experience, classType, preferredTiming, referralSource, agreedToTerms 
    } = formData;
    
    if (!studentName || !parentName || !email || !phone || !age || !country || !experience || !classType || !preferredTiming || !referralSource) {
      alert("Please fill in all mandatory fields.");
      return false;
    }

    if (!agreedToTerms) {
      alert("Please agree to the terms and conditions to proceed.");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    const ageValue = parseInt(age);
    if (ageValue < 4 || ageValue > 16 || isNaN(ageValue)) {
      setSubmitStatus("age_error");
      return false;
    }
    
    return true;
  };

  const handleWhatsApp = () => {
    if (!validateForm()) return;

    const whatsappMessage = `*Free Demo - PriyaRang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Student:* ${formData.studentName}%0A` +
      `*Parent:* ${formData.parentName}%0A` +
      `*Age:* ${formData.age}%0A` +
      `*Country:* ${formData.country}%0A` +
      `*Level:* ${formData.experience}%0A` +
      `*Class Type:* ${formData.classType}%0A` +
      `*Timing:* ${formData.preferredTiming}%0A` +
      `*Contact:* ${formData.phone}%0A` +
      `*Heard Via:* ${formData.referralSource}%0A` +
      `-------------------------------------------`;

    window.open(`https://wa.me/+919900514272?text=${whatsappMessage}`, "_blank");
    closeDemoModal();
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "Demo Booking", ...formData }),
      });
      if (response.ok) setSubmitStatus("success");
      else alert("Submission failed. Please try WhatsApp.");
    } catch (err) {
      alert("Connection error.");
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
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50 shrink-0">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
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

        <div className="p-6 md:p-8 overflow-y-auto no-scrollbar bg-white flex-1">
          {submitStatus === "success" ? (
             <div className="py-12 flex flex-col items-center text-center">
                <CheckCircle className="w-16 h-16 text-emerald-600 mb-4" />
                <h3 className="text-2xl font-black uppercase italic tracking-tighter">Booking Successful!</h3>
                <button onClick={closeDemoModal} className="mt-6 px-8 py-3 bg-[#1A1A1A] text-white rounded-xl font-bold uppercase italic">Close</button>
             </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="space-y-4">
              
              {/* Parent Details Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Parent Name *</label>
                  <EditorialInput placeholder="Parent Name" value={formData.parentName} onChange={(e) => setFormData({...formData, parentName: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address *</label>
                  <EditorialInput type="email" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
                </div>
              </div>

              {/* Contact & Country Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number *</label>
                  <EditorialInput type="tel" placeholder="WhatsApp Preferred" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Country *</label>
                  <div className="relative">
                    <select 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer text-slate-700 focus:border-[#2563EB] transition-all"
                      value={formData.country}
                      onChange={(e) => setFormData({...formData, country: e.target.value})}
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Others">Others</option>
                    </select>
                    <Globe className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Student Name & Age Row */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8 space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Name *</label>
                  <EditorialInput placeholder="Full Name" value={formData.studentName} onChange={(e) => setFormData({...formData, studentName: e.target.value})} />
                </div>
                <div className="sm:col-span-4 space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Age *</label>
                  <EditorialInput type="number" placeholder="4-16" value={formData.age} onChange={(e) => setFormData({...formData, age: e.target.value})} />
                </div>
              </div>

              {/* Chess Level & Class Type Row */}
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
                      <option value="Group Class">Group Class (Regular)</option>
                      <option value="1:1 Individual Class (Premium)">1:1 Individual Class (Premium)</option>
                    </select>
                    <Users className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Timing & Referral Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-blue-600 ml-1">Preferred Timing *</label>
                  <div className="relative">
                    <EditorialInput placeholder="e.g. Weekends 5pm" value={formData.preferredTiming} onChange={(e) => setFormData({...formData, preferredTiming: e.target.value})} />
                    <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">How did you hear about us? *</label>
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

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 py-2 cursor-pointer" onClick={() => setFormData({...formData, agreedToTerms: !formData.agreedToTerms})}>
                <div className={`w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors ${formData.agreedToTerms ? 'bg-blue-600 border-blue-600' : 'bg-slate-50 border-slate-200'}`}>
                   {formData.agreedToTerms && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tight">By submitting the form you agree to our terms and conditions</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button type="button" onClick={handleWhatsApp} className="flex-1 bg-[#25D366] text-white font-[1000] uppercase italic py-4 rounded-2xl shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3 text-xs md:text-sm">
                  <MessageCircle className="w-5 h-5" /> Book via Whatsapp
                </button>
                <button type="submit" disabled={isSubmitting} className="flex-1 bg-blue-600 text-white font-[1000] uppercase italic py-4 rounded-2xl shadow-xl hover:bg-slate-900 transition-all flex items-center justify-center gap-3 text-xs md:text-sm">
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Mail className="w-5 h-5" /> Book via Email <ArrowRight className="w-4 h-4 ml-1" /></>}
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}

const EditorialInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input {...props} className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:bg-white focus:border-[#2563EB] transition-all text-slate-700" />
);