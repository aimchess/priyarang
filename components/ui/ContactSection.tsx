"use client";

import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight,
  ShieldCheck,
  ChevronDown // Added for the dropdown arrow
} from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    parentName: "",
    kidName: "",
    kidAge: "", 
    email: "",
    waNumber: "",
    referralSource: "", // New field
    comment: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*Enrollment - PriyaRang Chess Academy*%0A` +
      `-------------------------------------------%0A` +
      `*Parent Name:* ${formData.parentName}%0A` +
      `*Student Name:* ${formData.kidName}%0A` +
      `*Student Age:* ${formData.kidAge}%0A` + 
      `*Email:* ${formData.email}%0A` +
      `*WhatsApp:* ${formData.waNumber}%0A` +
      `*Heard From:* ${formData.referralSource || "Not Specified"}%0A` + // Added here
      `*Comment:* ${formData.comment}%0A` +
      `-------------------------------------------`;

    const whatsappUrl = `https://wa.me/+919900514272?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="py-12 md:py-24 bg-white relative overflow-hidden font-sans">
      
      {/* --- BACKGROUND GHOST DECAL --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] sm:text-[15rem] md:text-[25rem] font-[1000] text-slate-50 leading-none select-none -z-0 tracking-tighter uppercase italic pointer-events-none opacity-40 sm:opacity-100 whitespace-nowrap">
        ENROLL
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* --- MAIN CONTACT BOX --- */}
        <div className="flex flex-col lg:flex-row rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-100 bg-white">
          
          {/* LEFT COLUMN: BRANDED INFO */}
          <div className="w-full lg:w-[40%] bg-[#1A1A1A] p-8 sm:p-10 md:p-16 text-white flex flex-col justify-between relative overflow-hidden">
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
                <ContactInfoItem icon={<MapPin />} label="Global HQ" value="Bengaluru, Karnataka" href="https://maps.app.goo.gl/YourActualGoogleMapsLink" />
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

          {/* RIGHT COLUMN: PREMIUM FORM */}
          <div className="w-full lg:w-[60%] p-6 sm:p-10 md:p-16 bg-white">
            <div className="mb-8 md:mb-12 space-y-2 text-center lg:text-left">
               <h3 className="text-3xl md:text-4xl font-[1000] text-[#1A1A1A] uppercase italic tracking-tighter">Inquiry Form</h3>
               <p className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest">Start your child's grandmaster journey today</p>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-5 md:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="sm:col-span-2">
                  <EditorialInput name="parentName" value={formData.parentName} onChange={handleChange} placeholder="Parent Name" required />
                </div>
                
                <EditorialInput name="kidName" value={formData.kidName} onChange={handleChange} placeholder="Student Name" required />
                <EditorialInput name="kidAge" type="number" value={formData.kidAge} onChange={handleChange} placeholder="Student Age" required />
                
                <EditorialInput name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Email Address" required />
                <EditorialInput name="waNumber" type="tel" value={formData.waNumber} onChange={handleChange} placeholder="WhatsApp Number" required />
                
                {/* NEW FIELD: How did you hear about us */}
                <div className="sm:col-span-2 relative">
                  <select 
                    name="referralSource"
                    required
                    value={formData.referralSource}
                    onChange={handleChange}
                    className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all appearance-none cursor-pointer text-sm"
                  >
                    <option value="" disabled>How did you hear about us?</option>
                    <option value="Reference">Reference</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Google / Website">Google / Website</option>
                    <option value="Academy Center">Academy Center</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>

                <div className="sm:col-span-2">
                  <textarea 
                    name="comment" 
                    value={formData.comment} 
                    onChange={handleChange} 
                    rows={4}
                    className="w-full px-5 py-4 md:px-6 md:py-5 bg-slate-50 border border-slate-200 rounded-xl md:rounded-2xl font-bold text-slate-700 focus:ring-2 focus:ring-[#2563EB]/20 focus:bg-white focus:border-[#2563EB] outline-none transition-all placeholder:text-slate-400 text-sm" 
                    placeholder="How can we help you?" 
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="group w-full lg:w-auto bg-[#F59E0B] text-white font-[1000] uppercase italic py-4 md:py-6 px-8 md:px-12 rounded-xl md:rounded-2xl flex items-center justify-center gap-4 transition-all shadow-xl shadow-orange-900/20 hover:bg-[#2563EB] active:scale-95"
                >
                  Send Inquiry
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoItem = ({ icon, label, value, href }: { icon: React.ReactElement, label: string, value: string, href?: string }) => (
  <div className="flex items-start gap-4 md:gap-6 group">
    <div className="w-10 h-10 md:w-14 md:h-14 bg-white/5 rounded-xl md:rounded-2xl flex items-center justify-center text-[#F59E0B] border border-white/10 group-hover:bg-[#2563EB] group-hover:text-white transition-all shadow-lg shrink-0">
      {React.cloneElement(icon, { className: "w-5 h-5 md:w-6 md:h-6", strokeWidth: 2.5 })}
    </div>
    <div className="space-y-0.5 md:space-y-1">
      <span className="block text-[8px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
      {href ? (
        <a 
          href={href} 
          className="text-base md:text-xl font-[1000] italic tracking-tighter group-hover:text-[#2563EB] transition-colors block"
          target={href.startsWith('http') ? "_blank" : undefined}
          rel={href.startsWith('http') ? "noopener noreferrer" : undefined}
        >
          {value}
        </a>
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