"use client";

import React, { useState } from 'react';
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
  Trophy,
  Users,
  Globe,
  MonitorPlay,
  FileText,
  UserCircle,
  GraduationCap
} from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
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
    agreedToTerms: false,
    isOnlineUnderstood: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validateForm = () => {
    const { 
      parentName, kidName, kidAge, email, phone, 
      country, chessLevel, classType, referralSource, 
      comment, agreedToTerms, isOnlineUnderstood 
    } = formData;
    
    if (!parentName || !kidName || !kidAge || !email || !phone || !country || !chessLevel || !classType || !referralSource || !comment) {
      alert("Please fill in all mandatory fields.");
      return false;
    }

    if (!agreedToTerms) {
      alert("Please agree to the terms and conditions.");
      return false;
    }

    if (!isOnlineUnderstood) {
      alert("Please confirm that you understand classes are online.");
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

    const message = `*Enquiry - PriyaRang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Parent Name:* ${formData.parentName}%0A` +
      `*Student Name:* ${formData.kidName}%0A` +
      `*Student Age:* ${formData.kidAge}%0A` + 
      `*Country:* ${formData.country}%0A` + 
      `*Chess Level:* ${formData.chessLevel}%0A` + 
      `*Class Type:* ${formData.classType}%0A` + 
      `*Email:* ${formData.email}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Heard From:* ${formData.referralSource}%0A` + 
      `*Comment:* ${formData.comment}%0A` +
      `*Online Classes Understood:* Yes%0A` +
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
          formType: "Inquiry Form",
          ...formData
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        alert("Failed to send email. Please try WhatsApp.");
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-12 md:py-24 bg-white relative overflow-hidden font-sans">
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] sm:text-[15rem] md:text-[25rem] font-[1000] text-slate-50 leading-none select-none -z-0 tracking-tighter uppercase italic pointer-events-none opacity-40 sm:opacity-100 whitespace-nowrap">
        ENROLL
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        <div className="flex flex-col lg:flex-row rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-100 bg-white min-h-[700px]">
          
          {/* LEFT COLUMN */}
          <div className="w-full lg:w-[40%] bg-[#1A1A1A] p-8 sm:p-10 md:p-16 text-white flex flex-col justify-between relative overflow-hidden shrink-0">
            <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-[#2563EB]/20 rounded-full blur-[60px] md:blur-[80px] -z-0" />
            
            <div className="relative z-10 space-y-10 md:space-y-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-1 w-8 md:w-10 bg-[#F59E0B]"></div>
                  <span className="text-[#F59E0B] font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em]">Connect Now</span>
                </div>
                <h3 className="text-4xl sm:text-5xl lg:text-6xl font-[1000] uppercase italic tracking-tighter leading-[1] md:leading-[0.9]">
                  Move <br className="hidden md:block" /> <span className="text-[#2563EB]">Towards</span> <br className="hidden md:block" /> Victory.
                </h3>
              </div>
              
              <div className="space-y-6 md:space-y-8">
                <ContactInfoItem icon={<Phone />} label="Direct Line" value="+91 99005 14272" href="tel:+919900514272" />
                <ContactInfoItem icon={<Mail />} label="Academic Support" value="contact@priyarang.com" href="mailto:contact@priyarang.com" />
                <ContactInfoItem icon={<MapPin />} label="Global HQ" value="Bengaluru, Karnataka" href="#" />
              </div>
            </div>

            <div className="relative z-10 mt-12 md:mt-16 p-6 md:p-8 bg-white/5 border border-white/10 rounded-[1.5rem] md:rounded-[2rem] backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="text-[#F59E0B] w-4 h-4 md:w-5 md:h-5" />
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">Verified Academy</span>
              </div>
              <p className="text-base md:text-lg font-bold italic leading-tight text-white/90">
                "Strategy is the art of seeing tomorrow's moves today."
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="w-full lg:w-[60%] p-6 sm:p-10 md:p-16 bg-white flex flex-col justify-center">
            {isSubmitted ? (
              <div className="flex flex-col items-center text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 shadow-xl shadow-emerald-500/10">
                  <CheckCircle className="w-10 h-10 md:w-12 md:h-12 text-emerald-500" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter">
                    Message sent successfully.
                  </h3>
                  <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">
                    We’ll get back to you soon.
                  </p>
                </div>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-[#2563EB] font-black text-[10px] uppercase tracking-widest border-b-2 border-[#2563EB] pb-1 hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-all"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8 md:mb-10 text-center space-y-1">
                   <h3 className="text-3xl md:text-4xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter leading-none">Inquiry Form</h3>
                   <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">Start a conversation with our team</p>
                </div>

                <form className="space-y-6">
                  {/* GROUP 1: PARENT INFO */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-1 border-b border-slate-50">
                      <UserCircle size={14} className="text-slate-400" />
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Parent / Contact Info</h4>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-4">
                      <EditorialInput name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Parent Full Name *" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <EditorialInput name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email Address *" />
                      <EditorialInput name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="Phone Number *" />
                    </div>

                    <div className="relative">
                      <select 
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all appearance-none cursor-pointer text-sm"
                      >
                        <option value="India">India</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                        <option value="Others">Others</option>
                      </select>
                      <Globe className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>

                  {/* GROUP 2: STUDENT PROFILE */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-1 border-b border-slate-50">
                      <GraduationCap size={14} className="text-[#2563EB]" />
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#2563EB]">Student Profile</h4>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                      <div className="sm:col-span-8">
                        <EditorialInput name="kidName" value={formData.kidName} onChange={handleChange} placeholder="Student Name *" />
                      </div>
                      <div className="sm:col-span-4">
                        <EditorialInput name="kidAge" type="number" value={formData.kidAge} onChange={handleChange} placeholder="Age *" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <select 
                          name="chessLevel"
                          value={formData.chessLevel}
                          onChange={handleChange}
                          className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all appearance-none cursor-pointer text-sm"
                        >
                          <option value="" disabled>Current Chess Level *</option>
                          <option value="Level 1: Basic (0-500)">Level 1: Basic (0-500)</option>
                          <option value="Level 2: Beginner (500-700)">Level 2: Beginner (500-700)</option>
                          <option value="Level 3: Novice (700-1000)">Level 3: Novice (700-1000)</option>
                          <option value="Level 4: Transitional (1000-1300)">Level 4: Transitional (1000-1300)</option>
                          <option value="Level 5: Intermediate (1300-1600)">Level 5: Intermediate (1300-1600)</option>
                          <option value="Level 6: Advanced (1600-1900)">Level 6: Advanced (1600-1900)</option>
                          <option value="Level 7: Expert (1900-2200)">Level 7: Expert (1900-2200)</option>
                          <option value="Level 8: Master (Above 2200)">Level 8: Master (Above 2200)</option>
                        </select>
                        <Trophy className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>

                      <div className="relative">
                        <select 
                          name="classType"
                          value={formData.classType}
                          onChange={handleChange}
                          className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all appearance-none cursor-pointer text-sm"
                        >
                          <option value="Group Class">Group Class (Regular)</option>
                          <option value="1:1 Individual Class (Premium)">1:1 Individual Class (Premium)</option>
                        </select>
                        <Users className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* GROUP 3: LOGISTICS */}
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                      <div className="relative">
                        <select 
                          name="referralSource"
                          value={formData.referralSource}
                          onChange={handleChange}
                          className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all appearance-none cursor-pointer text-sm"
                        >
                          <option value="" disabled>How did you hear about us? *</option>
                          <option value="Reference">Reference</option>
                          <option value="Instagram">Instagram</option>
                          <option value="Facebook">Facebook</option>
                          <option value="Google / Website">Google / Website</option>
                          <option value="Other">Other</option>
                        </select>
                        <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                      </div>

                      <textarea 
                        name="comment" 
                        value={formData.comment} 
                        onChange={handleChange} 
                        rows={3}
                        className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all placeholder:text-slate-400 text-sm" 
                        placeholder="How can we help you ? *" 
                      />
                    </div>
                  </div>

                  {/* CHECKBOXES */}
                  <div className="space-y-3 pt-2">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative mt-0.5">
                        <input 
                          type="checkbox" 
                          name="isOnlineUnderstood" 
                          checked={formData.isOnlineUnderstood} 
                          onChange={handleChange} 
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 border-2 border-slate-200 rounded-md bg-slate-50 peer-checked:bg-[#2563EB] peer-checked:border-[#2563EB] transition-all flex items-center justify-center">
                           <MonitorPlay size={12} className="text-white opacity-0 peer-checked:opacity-100" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-tight group-hover:text-slate-700 transition-colors">I understand classes are online via Zoom/Meet</p>
                      </div>
                    </label>

                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative mt-0.5">
                        <input 
                          type="checkbox" 
                          name="agreedToTerms" 
                          checked={formData.agreedToTerms} 
                          onChange={handleChange} 
                          className="peer sr-only"
                        />
                        <div className="w-5 h-5 border-2 border-slate-200 rounded-md bg-slate-50 peer-checked:bg-[#2563EB] peer-checked:border-[#2563EB] transition-all flex items-center justify-center">
                           <FileText size={12} className="text-white opacity-0 peer-checked:opacity-100" />
                        </div>
                      </div>
                      <span className="text-[10px] md:text-xs font-black text-slate-500 uppercase tracking-tight group-hover:text-slate-700 transition-colors">
                        By submitting the form you agree to our terms and conditions
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <button
                      type="button"
                      onClick={handleWhatsAppSubmit}
                      className="group bg-[#25D366] text-white font-[1000] uppercase italic py-4 md:py-5 rounded-xl md:rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-green-900/20 hover:scale-[1.02] active:scale-95"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Whatsapp Inquiry
                    </button>

                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={handleEmailSubmit}
                      className="group bg-[#1A1A1A] text-white font-[1000] uppercase italic py-4 md:py-5 rounded-xl md:rounded-2xl flex items-center justify-center gap-3 transition-all shadow-xl shadow-slate-900/20 hover:bg-[#2563EB] active:scale-95 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <Mail className="w-5 h-5" />
                          Email Inquiry
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// Sub-components
const ContactInfoItem = ({ icon, label, value, href }: { icon: React.ReactElement, label: string, value: string, href?: string }) => (
  <div className="flex items-start gap-4 md:gap-6 group">
    <div className="w-10 h-10 md:w-14 md:h-14 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center text-[#F59E0B] border border-white/10 group-hover:bg-[#2563EB] group-hover:text-white transition-all shadow-lg shrink-0">
      {React.cloneElement(icon, { className: "w-5 h-5 md:w-6 md:h-6", strokeWidth: 2.5 })}
    </div>
    <div className="space-y-0.5 md:space-y-1">
      <span className="block text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
      {href ? (
        <a href={href} className="text-base md:text-xl font-[1000] italic tracking-tighter group-hover:text-[#2563EB] transition-colors block">{value}</a>
      ) : (
        <p className="text-base md:text-xl font-[1000] italic tracking-tighter group-hover:text-[#2563EB] transition-colors">{value}</p>
      )}
    </div>
  </div>
);

const EditorialInput = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    {...props}
    className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all placeholder:text-slate-400 text-sm"
  />
);

export default ContactSection;