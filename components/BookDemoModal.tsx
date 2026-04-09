"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  CheckCircle, 
  Loader2, 
  ArrowRight, 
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
    country: "India", 
    experience: "", 
    classType: "Group Class", 
    preferredTiming: "",
    referralSource: "", 
  });
  
  // New checkbox state
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  
  // Track which fields have errors
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | "age_error" | null>(null);

  // Clear errors when modal closes/opens
  useEffect(() => {
    if (!isOpen) {
      setErrors({});
      setSubmitStatus(null);
      setAgreedToTerms(false); // Reset checkbox when modal closes
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const validateForm = () => {
    const newErrors: Record<string, boolean> = {};
    
    // Check mandatory fields
    Object.keys(formData).forEach((key) => {
      if (!formData[key as keyof typeof formData]) {
        newErrors[key] = true;
      }
    });

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = true;
    }

    // Age validation
    const ageValue = parseInt(formData.age);
    if (isNaN(ageValue) || ageValue < 4 || ageValue > 16) {
      newErrors.age = true;
    }

    // Checkbox validation
    if (!agreedToTerms) {
      newErrors.agreedToTerms = true;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFieldChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
    // Clear error for this field as user types
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleWhatsApp = () => {
    if (!validateForm()) return;

    const message =
      `*Free Demo - PriyaRang Chess Academy*\n` +
      `-------------------------------------------\n` +

      `*Parent:* ${formData.parentName}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*Country:* ${formData.country}\n` +

      `-------------------------------------------\n` +

      `*Student:* ${formData.studentName}\n` +
      `*Age:* ${formData.age}\n` +
      `*Level:* ${formData.experience}\n` +
      `*Class Type:* ${formData.classType}\n` +
      `*Preferred Timing:* ${formData.preferredTiming}\n` +
      `*Source:* ${formData.referralSource}`;

    const encodedMessage = encodeURIComponent(message);

    window.open(
      `https://wa.me/919900514272?text=${encodedMessage}`,
      "_blank"
    );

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
      else setSubmitStatus("error");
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
              
              {/* Mandatory fields indicator */}
              {Object.keys(errors).length > 0 && (
                <p className="text-red-500 text-[10px] font-black uppercase tracking-widest text-center animate-pulse">
                  Please fill all highlighted fields correctly
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.parentName ? 'text-red-500' : 'text-slate-400'}`}>Parent Name *</label>
                  <EditorialInput error={errors.parentName} placeholder="Parent Name" value={formData.parentName} onChange={(e) => handleFieldChange('parentName', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.email ? 'text-red-500' : 'text-slate-400'}`}>Email Address *</label>
                  <EditorialInput error={errors.email} type="email" placeholder="Email Address" value={formData.email} onChange={(e) => handleFieldChange('email', e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.phone ? 'text-red-500' : 'text-slate-400'}`}>Phone Number *</label>
                  <EditorialInput error={errors.phone} type="tel" placeholder="WhatsApp Preferred" value={formData.phone} onChange={(e) => handleFieldChange('phone', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Country *</label>
                  <div className="relative">
                    <select 
                      className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer transition-all ${errors.country ? 'border-red-500' : 'border-slate-200 focus:border-[#2563EB]'}`}
                      value={formData.country}
                      onChange={(e) => handleFieldChange('country', e.target.value)}
                    >
                      <option value="India">India</option>
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                      <option value="Others">Others</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8 space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.studentName ? 'text-red-500' : 'text-slate-400'}`}>Student Name *</label>
                  <EditorialInput error={errors.studentName} placeholder="Full Name" value={formData.studentName} onChange={(e) => handleFieldChange('studentName', e.target.value)} />
                </div>
                <div className="sm:col-span-4 space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.age ? 'text-red-500' : 'text-slate-400'}`}>Age (4-16) *</label>
                  <EditorialInput 
                    error={errors.age}
                    type="number" 
                    placeholder="4-16" 
                    value={formData.age} 
                    onChange={(e) => handleFieldChange('age', e.target.value)} 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.experience ? 'text-red-500' : 'text-slate-400'}`}>Chess Level *</label>
                  <div className="relative">
                    <select 
                      className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer transition-all ${errors.experience ? 'border-red-500' : 'border-slate-200 focus:border-[#2563EB]'} ${formData.experience === "" ? "text-slate-400" : "text-slate-700"}`}
                      value={formData.experience}
                      onChange={(e) => handleFieldChange('experience', e.target.value)}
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
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400 ml-1">Class Type *</label>
                  <div className="relative">
                    <select 
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer text-slate-700 focus:border-[#2563EB] transition-all"
                      value={formData.classType}
                      onChange={(e) => handleFieldChange('classType', e.target.value)}
                    >
                      <option value="Group Class">Group Class (Regular)</option>
                      <option value="1:1 Individual Class (Premium)">1:1 Individual Class (Premium)</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.preferredTiming ? 'text-red-500' : 'text-slate-400'}`}>Preferred Demo Time *</label>
                  <EditorialInput error={errors.preferredTiming} placeholder="Wednesday Morning Time" value={formData.preferredTiming} onChange={(e) => handleFieldChange('preferredTiming', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <label className={`text-[9px] font-black uppercase tracking-widest ml-1 ${errors.referralSource ? 'text-red-500' : 'text-slate-400'}`}>Source *</label>
                  <div className="relative">
                    <select 
                      className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer transition-all ${errors.referralSource ? 'border-red-500' : 'border-slate-200 focus:border-[#2563EB]'} ${formData.referralSource === "" ? "text-slate-400" : "text-slate-700"}`}
                      value={formData.referralSource}
                      onChange={(e) => handleFieldChange('referralSource', e.target.value)}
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

              {/* New Checkbox */}
              <div className="pt-2">
                <label className={`flex items-start gap-3 cursor-pointer text-sm ${errors.agreedToTerms ? 'text-red-500' : 'text-slate-600'}`}>
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => {
                      setAgreedToTerms(e.target.checked);
                      if (errors.agreedToTerms) {
                        setErrors((prev) => {
                          const next = { ...prev };
                          delete next.agreedToTerms;
                          return next;
                        });
                      }
                    }}
                    className="mt-0.5 w-5 h-5 accent-[#2563EB] border-2 border-slate-300 rounded cursor-pointer"
                  />
                  <span>
                    I will use a laptop/tablet/computer with a stable internet connection.
                  </span>
                </label>
                {errors.agreedToTerms && (
                  <p className="text-red-500 text-[10px] mt-1 ml-8">Please agree to this requirement</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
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

const EditorialInput = ({ error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { error?: boolean }) => (
  <input 
    {...props} 
    className={`w-full px-5 py-4 bg-slate-50 border rounded-2xl font-bold text-sm outline-none focus:bg-white transition-all text-slate-700 ${error ? 'border-red-500 bg-red-50/30' : 'border-slate-200 focus:border-[#2563EB]'}`} 
  />
);