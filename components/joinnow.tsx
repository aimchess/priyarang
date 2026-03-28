"use client";

import React, { useState } from "react";
import { 
  X, 
  CheckCircle, 
  Loader2, 
  ShieldCheck, 
  ArrowRight, 
  Calendar, 
  ChevronDown,
  MessageCircle,
  Mail,
  Trophy,
  Users,
  Globe,
  MonitorPlay,
  UserCircle,
  GraduationCap
} from "lucide-react";
import { useJoinModal } from "@/src/context/JoinContext";
import { motion } from "framer-motion";

export default function JoinNowModal() {
  const { isJoinOpen, closeJoinModal } = useJoinModal();
  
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
    isOnlineUnderstood: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | null>(null);

  if (!isJoinOpen) return null;

  const validateForm = () => {
    const { 
      studentName, parentName, email, phone, age, country, 
      experience, classType, preferredTiming, referralSource, 
      agreedToTerms, isOnlineUnderstood 
    } = formData;

    if (!studentName || !parentName || !email || !phone || !age || !country || !experience || !classType || !preferredTiming || !referralSource) {
      alert("Please fill in all mandatory fields.");
      return false;
    }

    if (!agreedToTerms) {
      alert("Please agree to the terms and conditions to proceed.");
      return false;
    }

    if (!isOnlineUnderstood) {
      alert("Please confirm that you understand classes are conducted online.");
      return false;
    }

    const ageValue = parseInt(age);
    if (ageValue < 4 || ageValue > 16 || isNaN(ageValue)) {
      setSubmitStatus("age_error");
      alert("Student age must be between 4 and 16 years.");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return false;
    }

    return true;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const whatsappMessage = `*Enrollment - PriyaRang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Student:* ${formData.studentName}%0A` +
      `*Parent:* ${formData.parentName}%0A` +
      `*Age:* ${formData.age}%0A` +
      `*Country:* ${formData.country}%0A` +
      `*Level:* ${formData.experience}%0A` +
      `*Interested In:* ${formData.classType}%0A` +
      `*Timing:* ${formData.preferredTiming}%0A` + 
      `*Heard Via:* ${formData.referralSource}%0A` +
      `*Online Classes Confirmed:* Yes%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/+919900514272?text=${whatsappMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, formType: "Enrollment Form" }),
      });
      if (response.ok) {
        setSubmitStatus("success");
      } else {
        alert("Error sending message. Please try WhatsApp.");
      }
    } catch (err) {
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
          <div className="flex items-start justify-between">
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
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <CheckCircle className="w-20 h-20 text-emerald-600 mb-6" />
              <h3 className="text-2xl font-black uppercase italic tracking-tighter">Enrollment Sent!</h3>
              <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">We will contact you shortly.</p>
              <button onClick={closeJoinModal} className="mt-8 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black uppercase italic text-sm transition-all active:scale-95">Close Window</button>
            </div>
          ) : (
            <form className="space-y-6">
              
              {/* GROUP 1: PARENT/CONTACT INFO */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-slate-50">
                   <UserCircle size={14} className="text-slate-400" />
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Parent / Guardian Info</h4>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Parent Name *</label>
                    <JoinInput placeholder="Full Name" value={formData.parentName} onChange={(e: any) => setFormData({...formData, parentName: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address *</label>
                    <JoinInput type="email" placeholder="email@example.com" value={formData.email} onChange={(e: any) => setFormData({...formData, email: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number *</label>
                    <JoinInput type="tel" placeholder="WhatsApp Number" value={formData.phone} onChange={(e: any) => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Country *</label>
                    <div className="relative">
                      <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer text-slate-700 focus:border-blue-500 transition-all"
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
              </div>

              {/* GROUP 2: STUDENT DATA (Name, Age, Level close together) */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-1 border-b border-slate-50">
                   <GraduationCap size={14} className="text-blue-600" />
                   <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-600">Student Profile</h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-8 space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Student Name *</label>
                    <JoinInput placeholder="Child's Full Name" value={formData.studentName} onChange={(e: any) => setFormData({...formData, studentName: e.target.value})} />
                  </div>
                  <div className="sm:col-span-4 space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Age *</label>
                    <JoinInput type="number" placeholder="4-16 Yrs" value={formData.age} onChange={(e: any) => setFormData({...formData, age: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Current Level *</label>
                    <div className="relative">
                      <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
                        value={formData.experience}
                        onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      >
                        <option value="" disabled>Select Chess Level</option>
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
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Preferred Class *</label>
                    <div className="relative">
                      <select 
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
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
              </div>

              {/* GROUP 3: LOGISTICS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-blue-600 ml-1">Preferred Timing *</label>
                   <JoinInput placeholder="e.g. Weekends 5PM" value={formData.preferredTiming} onChange={(e: any) => setFormData({...formData, preferredTiming: e.target.value})} />
                </div>
                <div className="space-y-1">
                   <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Referral Source *</label>
                   <div className="relative">
                    <select 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none focus:border-blue-500 transition-all text-slate-700 appearance-none cursor-pointer"
                      value={formData.referralSource}
                      onChange={(e) => setFormData({...formData, referralSource: e.target.value})}
                    >
                      <option value="" disabled>How did you hear about us?</option>
                      <option value="Reference">Friend/Family Reference</option>
                      <option value="Instagram">Instagram</option>
                      <option value="Facebook">Facebook</option>
                      <option value="Google">Google Search</option>
                      <option value="Other">Other</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Checkboxes Area */}
              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 cursor-pointer group" onClick={() => setFormData({...formData, agreedToTerms: !formData.agreedToTerms})}>
                  <div className={`mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${formData.agreedToTerms ? 'bg-blue-600 border-blue-600' : 'bg-slate-50 border-slate-200'}`}>
                     {formData.agreedToTerms && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-tight group-hover:text-slate-700 transition-colors">By submitting the form you agree to our terms and conditions</p>
                </div>

                <div className="flex items-start gap-3 cursor-pointer group" onClick={() => setFormData({...formData, isOnlineUnderstood: !formData.isOnlineUnderstood})}>
                  <div className={`mt-0.5 w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${formData.isOnlineUnderstood ? 'bg-blue-600 border-blue-600' : 'bg-slate-50 border-slate-200'}`}>
                     {formData.isOnlineUnderstood && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <div className="flex items-center gap-2">
                    <MonitorPlay size={14} className="text-blue-600" />
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-tight group-hover:text-slate-700 transition-colors">I understand classes are online via Zoom/Meet</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <button type="button" onClick={handleWhatsAppSubmit} className="w-full bg-[#25D366] text-white font-[1000] uppercase italic py-4 rounded-2xl shadow-xl hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3 text-xs md:text-sm transition-all">
                  <MessageCircle className="w-5 h-5" /> Join via Whatsapp
                </button>
                <button type="button" disabled={isSubmitting} onClick={handleEmailSubmit} className="w-full bg-blue-600 text-white font-[1000] uppercase italic py-4 rounded-2xl shadow-xl hover:bg-slate-900 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 text-xs md:text-sm transition-all">
                  {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Mail className="w-5 h-5" /> Join via Email <ArrowRight className="w-4 h-4 ml-1" /></>}
                </button>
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