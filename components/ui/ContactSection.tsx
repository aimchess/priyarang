"use client";

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  CheckCircle,
  Loader2,
  MessageCircle,
  MonitorPlay,
  UserCircle,
  GraduationCap,
  Trophy,
  Users,
  Globe,
  Zap,
  Check,
  Target,
  HelpCircle,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

/**
 * PRIYARANG CHESS ACADEMY - OFFICIAL CONTACT SECTION
 * 
 * Features:
 * 1. Fixed Tick Option: Manual toggle logic ensures the checkbox is 100% reliable.
 * 2. Grouped Output: WhatsApp/Email data is structured into Parent, Student, and Inquiry blocks.
 * 3. FAQ Redirect: Replaced enrollment steps with a clickable FAQ anchor.
 * 4. Premium UI: Framer Motion and Editorial-grade typography.
 */

// --- Data Types ---
interface FormData {
  parentName: string;
  kidName: string;
  kidAge: string; 
  email: string;
  phone: string;
  country: string; 
  chessLevel: string; 
  classType: string; 
  referralSource: string;
  comment: string;
  isOnlineUnderstood: boolean;
}

const ContactSection: React.FC = () => {
  // --- Form State ---
  const [formData, setFormData] = useState<FormData>({
    parentName: "",
    kidName: "",
    kidAge: "", 
    email: "",
    phone: "",
    country: "India", 
    chessLevel: "", 
    classType: "Group Class", 
    referralSource: "",
    comment: "",
    isOnlineUnderstood: false,
  });

  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // --- Change Handlers ---
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData((prev) => ({ ...prev, [name]: val }));

    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  /**
   * Manual Checkbox Toggle Fix
   * Ensures the tick works perfectly on all devices
   */
  const toggleCheckbox = () => {
    setFormData(prev => ({ ...prev, isOnlineUnderstood: !prev.isOnlineUnderstood }));
    if (errors.isOnlineUnderstood) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated.isOnlineUnderstood;
        return updated;
      });
    }
  };

  /**
   * Helper function to scroll to FAQ section
   */
  const scrollToFaq = () => {
    const faqSection = document.getElementById('faq-section');
    if (faqSection) {
      faqSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // --- Validation Logic ---
  const validateForm = () => {
    const newErrors: Record<string, boolean> = {};
    const required: (keyof FormData)[] = [
      "parentName", "kidName", "kidAge", "email", "phone", 
      "country", "chessLevel", "classType", "referralSource", "comment"
    ];

    required.forEach(field => {
      if (!formData[field]) newErrors[field] = true;
    });

    if (!formData.isOnlineUnderstood) newErrors.isOnlineUnderstood = true;

    const ageValue = parseInt(formData.kidAge);
    if (isNaN(ageValue) || ageValue < 4 || ageValue > 16) newErrors.kidAge = true;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) newErrors.email = true;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- Submission Formatter (GROUPED OUTPUT) ---
  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const message = 
      `*INQUIRY - PRIYARANG CHESS ACADEMY*%0A` +
      `-------------------------------------------%0A` +
      `*👤 PARENT DETAILS*%0A` +
      `- Name: ${formData.parentName}%0A` +
      `- Email: ${formData.email}%0A` +
      `- Phone: ${formData.phone}%0A` +
      `- Country: ${formData.country}%0A%0A` +
      `*🎓 STUDENT DETAILS*%0A` +
      `- Name: ${formData.kidName}%0A` +
      `- Age: ${formData.kidAge}%0A` + 
      `- Level: ${formData.chessLevel}%0A%0A` +
      `*📋 INQUIRY DETAILS*%0A` +
      `- Type: ${formData.classType}%0A` + 
      `- Source: ${formData.referralSource}%0A` + 
      `- Message: ${formData.comment}%0A%0A` +
      `*Status:* Online Classes Understood%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/+919900514272?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
           formType: "Inquiry", 
          academy: "PriyaRang Chess",
          parentSection: { name: formData.parentName, email: formData.email, phone: formData.phone, country: formData.country },
          studentSection: { name: formData.kidName, age: formData.kidAge, level: formData.chessLevel },
          inquirySection: { class: formData.classType, source: formData.referralSource, message: formData.comment }
        }),
      });

      if (response.ok) setIsSubmitted(true);
      else setErrors({ submit: true });
    } catch (error) {
       setErrors({ submit: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-24 bg-white relative overflow-hidden font-sans">
      
      {/* Background Decor */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] sm:text-[15rem] md:text-[25rem] font-[1000] text-slate-50 leading-none select-none -z-0 tracking-tighter uppercase italic pointer-events-none whitespace-nowrap"
      >
        ENROLL
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-100 bg-white min-h-[850px]">
          
          {/* --- LEFT COLUMN: BRANDING --- */}
          <div className="w-full lg:w-[45%] bg-[#1A1A1A] p-8 sm:p-12 md:p-16 text-white flex flex-col justify-between relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#2563EB]/20 rounded-full blur-[80px] -z-0" />
            
            <div className="relative z-10 space-y-12">
              <div className="space-y-4">
                <motion.div initial={{ x: -20, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} className="flex items-center gap-3">
                  <div className="h-1 w-10 bg-[#F59E0B]"></div>
                  <span className="text-[#F59E0B] font-black text-xs uppercase tracking-[0.4em]">Connect Now</span>
                </motion.div>
                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-[1000] uppercase italic tracking-tighter leading-[0.9]">
                  Move <br /> <span className="text-[#2563EB]">Towards</span> <br /> Victory.
                </h3>
              </div>
              
              <div className="grid grid-cols-2 gap-6 py-8 border-y border-white/10">
                <StatItem icon={<Users size={18} />} count="2000+" label="Active Students" />
                <StatItem icon={<Globe size={18} />} count="20+" label="Countries Served" />
              </div>

              <div className="space-y-6">
                <ContactInfoItem icon={<Phone />} label="Direct Line" value="+91 99005 14272" href="tel:+919900514272" />
                <ContactInfoItem icon={<Mail />} label="Academic Support" value="contact@priyarang.com" href="mailto:contact@priyarang.com" />
                <ContactInfoItem icon={<MapPin />} label="Global HQ" value="Bengaluru, Karnataka" />
              </div>

              {/* FAQ REDIRECT SECTION (REPLACED ENROLLMENT PROCESS) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="hidden lg:block pt-6"
              >
                 <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:border-[#2563EB]/50 transition-all">
                    <p className="text-sm font-bold text-white/70 italic leading-relaxed">
                      Have questions? Before reaching out, kindly review our{" "}
                      <button 
                        onClick={scrollToFaq} 
                        className="text-[#2563EB] underline underline-offset-4 hover:text-white transition-colors cursor-pointer font-black"
                      >
                        FAQs
                      </button>{" "}
                      for quick answers.
                    </p>
                 </div>
              </motion.div>
            </div>

            <div className="relative z-10 mt-12 p-8 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="text-[#F59E0B] w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Verified FIDE Academy</span>
              </div>
              <p className="text-lg font-bold italic leading-tight text-white/90">
                "Strategy is the art of seeing tomorrow's moves today."
              </p>
            </div>
          </div>

          {/* --- RIGHT COLUMN: FORM --- */}
          <div className="w-full lg:w-[55%] p-6 sm:p-10 md:p-16 bg-white flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex flex-col items-center text-center space-y-6">
                  <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 shadow-xl shadow-emerald-500/10">
                    <CheckCircle className="w-12 h-12 text-emerald-500" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-4xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter">Sent successfully.</h3>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">We will contact you shortly.</p>
                  </div>
                  <button onClick={() => setIsSubmitted(false)} className="text-[#2563EB] font-black text-xs uppercase tracking-widest border-b-2 border-[#2563EB] pb-1">Send another inquiry</button>
                </motion.div>
              ) : (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="mb-10 text-center lg:text-left space-y-1">
                     <h3 className="text-4xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter leading-none">Inquiry Form</h3>
                     <p className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${Object.keys(errors).length > 0 ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
                        {Object.keys(errors).length > 0 ? "⚠️ Complete all mandatory fields" : "Start a conversation with our team"}
                     </p>
                  </div>

                  <form className="space-y-8">
                    {/* GROUP 1: PARENT */}
                    <div className="space-y-4">
                      <FormGroupLabel icon={<UserCircle size={14} />} title="Parent / Contact Info" />
                      <EditorialInput name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Parent Full Name *" error={errors.parentName} />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <EditorialInput name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email Address *" error={errors.email} />
                        <EditorialInput name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Phone Number *" error={errors.phone} />
                      </div>
                      <div className="relative group">
                        <select name="country" value={formData.country} onChange={handleChange} className={`w-full px-6 h-[65px] bg-slate-50 border rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer transition-all ${errors.country ? 'border-red-500 bg-red-50/30' : 'border-slate-200 focus:border-[#2563EB] focus:bg-white text-slate-700'}`}>
                          <option value="India">India</option>
                          <option value="United States">United States</option>
                          <option value="United Kingdom">United Kingdom</option>
                          <option value="Canada">Canada</option>
                          <option value="Australia">Australia</option>
                          <option value="Others">Others</option>
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-[#2563EB] transition-colors" />
                      </div>
                    </div>

                    {/* GROUP 2: STUDENT */}
                    <div className="space-y-4">
                      <FormGroupLabel icon={<GraduationCap size={14} />} title="Student Profile" />
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                        <div className="sm:col-span-8">
                          <EditorialInput name="kidName" value={formData.kidName} onChange={handleChange} placeholder="Student Name *" error={errors.kidName} />
                        </div>
                        <div className="sm:col-span-4">
                          <EditorialInput name="kidAge" type="number" min="4" max="16" value={formData.kidAge} onChange={handleChange} placeholder="Age *" error={errors.kidAge} />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="relative group">
                          <select name="chessLevel" value={formData.chessLevel} onChange={handleChange} className={`w-full px-6 h-[65px] bg-slate-50 border rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer transition-all ${errors.chessLevel ? 'border-red-500 bg-red-50/30' : 'border-slate-200 focus:border-[#2563EB] focus:bg-white'} ${formData.chessLevel === "" ? "text-slate-400" : "text-slate-700"}`}>
                            <option value="" disabled>Current Chess Level *</option>
                            <option value="Level 1: Basic (0-500)">Level 1: Basic (0-500)</option>
                            <option value="Level 2: Beginner (500-700)">Level 2: Beginner (500-700)</option>
                            <option value="Level 3: Novice (700-1000)">Level 3: Novice (700-1000)</option>
                            <option value="Level 4: Transitional (1000-1300)">Level 4: Transitional (1000-1300)</option>
                            <option value="Level 5: Intermediate (1300-1600)">Level 5: Intermediate (1300-1600)</option>
                            <option value="Level 6: Advanced (1600-1900)">Level 6: Advanced (1600-1900)</option>
                          </select>
                          <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-[#2563EB] transition-colors" />
                        </div>
                        <div className="relative group">
                          <select name="classType" value={formData.classType} onChange={handleChange} className="w-full px-6 h-[65px] bg-slate-50 border border-slate-200 rounded-2xl font-bold text-slate-700 focus:border-[#2563EB] outline-none appearance-none text-sm cursor-pointer">
                            <option value="Group Class">Group Class (Regular)</option>
                            <option value="1:1 Individual Class">1:1 Individual Class</option>
                          </select>
                          <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-[#2563EB] transition-colors" />
                        </div>
                      </div>
                    </div>

                    {/* GROUP 3: LOGISTICS */}
                    <div className="space-y-4">
                      <FormGroupLabel icon={<Target size={14} />} title="Inquiry Logistics" />
                      <div className="relative group">
                        <select name="referralSource" value={formData.referralSource} onChange={handleChange} className={`w-full px-6 h-[65px] bg-slate-50 border rounded-2xl font-bold text-sm outline-none appearance-none cursor-pointer transition-all ${errors.referralSource ? 'border-red-500 bg-red-50/30' : 'border-slate-200 focus:border-[#2563EB] focus:bg-white'} ${formData.referralSource === "" ? "text-slate-400" : "text-slate-700"}`}>
                          <option value="" disabled>How did you hear about us? *</option>
                          <option value="Reference">Reference</option>
                          <option value="Instagram">Instagram</option>
                          <option value="Facebook">Facebook</option>
                          <option value="Google / Website">Google / Website</option>
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none group-hover:text-[#2563EB] transition-colors" />
                      </div>
                      <textarea name="comment" value={formData.comment} onChange={handleChange} rows={3} className={`w-full px-6 py-5 bg-slate-50 border rounded-2xl font-bold text-sm outline-none transition-all placeholder:text-slate-400 text-slate-700 resize-none ${errors.comment ? 'border-red-500 bg-red-50/30' : 'border-slate-200 focus:border-[#2563EB] focus:bg-white'}`} placeholder="How can we help you ? *" />
                    </div>

                    {/* FIXED TICK BOX COMPONENT */}
                    <motion.div 
                      whileTap={{ scale: 0.98 }}
                      onClick={toggleCheckbox}
                      className={`p-5 rounded-2xl border-2 cursor-pointer flex items-center gap-5 transition-all ${formData.isOnlineUnderstood ? 'bg-blue-50 border-blue-200' : errors.isOnlineUnderstood ? 'bg-red-50 border-red-200 animate-pulse' : 'bg-slate-50 border-transparent hover:bg-slate-100'}`}
                    >
                      <div className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${formData.isOnlineUnderstood ? 'bg-[#2563EB] border-[#2563EB] shadow-lg shadow-blue-500/20' : 'bg-white border-slate-300'}`}>
                         <AnimatePresence>
                           {formData.isOnlineUnderstood && (
                             <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                                <Check size={16} className="text-white" strokeWidth={4} />
                             </motion.div>
                           )}
                         </AnimatePresence>
                      </div>
                      <div className="space-y-0.5">
                        <p className={`text-[11px] font-black uppercase tracking-tight ${formData.isOnlineUnderstood ? 'text-blue-700' : 'text-slate-500'}`}>
                          I understand classes are online via Zoom/Meet *
                        </p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Required for submission</p>
                      </div>
                    </motion.div>

                    {/* ACTION BUTTONS */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="button" onClick={handleWhatsAppSubmit} className="h-[72px] bg-[#25D366] text-white font-[1000] uppercase italic py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-green-900/10 active:shadow-none">
                        <MessageCircle className="w-6 h-6 fill-white" /> Whatsapp Inquiry
                      </motion.button>
                      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="button" disabled={isSubmitting} onClick={handleEmailSubmit} className="h-[72px] bg-[#1A1A1A] text-white font-[1000] uppercase italic py-4 rounded-2xl flex items-center justify-center gap-3 transition-all hover:bg-[#2563EB] shadow-xl shadow-slate-900/10 active:shadow-none disabled:opacity-50">
                        {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Mail className="w-6 h-6" /> Email Inquiry <ArrowRight className="w-5 h-5" /></>}
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Sub-Components ---

const StatItem = ({ icon, count, label }: { icon: React.ReactNode, count: string, label: string }) => (
  <div className="space-y-1">
    <div className="flex items-center gap-2 text-[#F59E0B]">
      {icon}
      <span className="text-2xl font-[1000] italic">{count}</span>
    </div>
    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</p>
  </div>
);

const FormGroupLabel = ({ icon, title }: { icon: React.ReactNode, title: string }) => (
  <div className="flex items-center gap-2 pb-1 border-b border-slate-50">
    <span className="text-slate-400">{icon}</span>
    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{title}</h4>
  </div>
);

const ContactInfoItem = ({ icon, label, value, href }: { icon: React.ReactElement, label: string, value: string, href?: string }) => (
  <div className="flex items-start gap-4 md:gap-6 group">
    <div className="w-12 h-12 md:w-16 md:h-16 bg-white/5 rounded-2xl flex items-center justify-center text-[#F59E0B] border border-white/10 group-hover:bg-[#2563EB] group-hover:text-white transition-all shadow-lg shrink-0">
      {React.cloneElement(icon, { className: "w-6 h-6 md:w-7 md:h-7", strokeWidth: 2.5 })}
    </div>
    <div className="space-y-1">
      <span className="block text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
      {href ? (
        <a href={href} className="text-xl md:text-2xl font-[1000] italic tracking-tighter group-hover:text-[#2563EB] transition-colors block">{value}</a>
      ) : (
        <p className="text-xl md:text-2xl font-[1000] italic tracking-tighter group-hover:text-[#2563EB] transition-colors">{value}</p>
      )}
    </div>
  </div>
);

const EditorialInput = ({ error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { error?: boolean }) => (
  <input 
    {...props}
    className={`w-full px-6 h-[65px] bg-slate-50 border rounded-2xl font-bold text-sm outline-none transition-all placeholder:text-slate-300 text-slate-700 ${error ? 'border-red-500 bg-red-50/30' : 'border-slate-200 focus:border-[#2563EB] focus:bg-white focus:shadow-lg focus:shadow-blue-500/5'}`}
  />
);

export default ContactSection;
