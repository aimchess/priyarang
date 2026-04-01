"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  ArrowUp,
  MapPin,
  ChevronRight,
  Heart,
  Download,
  Share2,
  FileText
} from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SiGooglemaps } from "react-icons/si";
import Image from "next/image";

const links = [
  { name: "Policy", url: "/policy" },
  { name: "Blog", url: "/blog" },
  { name: "Contact", url: "/contact" },
  { name: "Payment Portal", url: "/payment" }
];

const socials = [
  {
    icon: FaFacebook,
    link: "https://www.facebook.com/PriyaRangChessAcademy",
    color: "text-[#1877F2] hover:bg-[#1877F2]"
  },
  {
    icon: FaInstagram,
    link: "https://www.instagram.com/priyarangchessacademy?igsh=MW9tOWZvZ2xucm94cg%3D%3D%22",
    color: "text-[#E4405F] hover:bg-[#E4405F]"
  },
  {
    icon: SiGooglemaps,
    link: "https://share.google/4hrO73AuEb9MertWM",
    color: "text-[#34A853] hover:bg-[#34A853]"
  }
];

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  // Function to handle sharing the brochure
  const handleShareBrochure = async () => {
    const brochureUrl = `${window.location.origin}/broucher.pdf`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Priyarang Chess Academy Brochure',
          text: 'Check out the curriculum and details of Priyarang Chess Academy!',
          url: brochureUrl,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(brochureUrl);
      alert("Brochure link copied to clipboard!");
    }
  };

  return (
    <footer className="relative bg-[#2563EB] text-white pt-10 md:pt-16 overflow-hidden font-sans">
      
      {/* --- BACKGROUND DECORATION --- */}
      <div className="absolute bottom-[-5%] right-[-5%] w-[450px] h-[300px] opacity-40 rotate-12 pointer-events-none hidden xl:block">
        <img 
          src="/footer.png" 
          alt="Chessboard Decoration" 
          className="w-full h-full object-cover rounded-2xl"
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* --- TOP BRANDING & SOCIALS --- */}
        <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left mb-10 pb-8 border-b border-white/10 gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border-[3px] border-black group hover:rotate-12 transition-transform shrink-0 overflow-hidden">
              <Image
                src="/logo.jpeg"
                alt="Logo"
                width={50}
                height={50}
                className="w-full h-full object-contain p-2"
              />
            </div>
            <div>
              <h3 className="text-xl font-black uppercase tracking-widest leading-none">Priyarang Chess Academy</h3>
              <p className="text-sm font-medium opacity-80 italic mt-1">Nurturing chess champions.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            {socials.map((social, i) => {
              const Icon = social.icon;
              return (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 bg-white border-2 border-black rounded-xl flex items-center justify-center ${social.color} hover:text-white transition-all hover:-translate-y-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-0`}
                  aria-label="Social Media"
                >
                  <Icon size={18} fill="currentColor" className="stroke-none" />
                </a>
              );
            })}
          </div>
        </div>

        {/* --- MAIN CONTENT GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* 1. QUICK LINKS */}
          <div className="space-y-5">
            <h4 className="text-md font-[1000] uppercase tracking-tighter border-b-2 border-[#F59E0B] inline-block pb-1">
              Explore
            </h4>
            <ul className="flex flex-col gap-3">
              {links.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.url}
                    className="group flex items-center gap-2 font-bold hover:text-[#F59E0B] transition-colors text-xs md:text-sm"
                  >
                    <ChevronRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform text-[#F59E0B]"
                    />
                    <span className="uppercase tracking-wider">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. BROCHURE SECTION (NEW) */}
          <div className="space-y-5">
            <h4 className="text-md font-[1000] uppercase tracking-tighter border-b-2 border-[#F59E0B] inline-block pb-1">
              Resources
            </h4>
            <div className="bg-white/10 p-5 rounded-2xl border border-white/20 shadow-xl group">
              <div className="flex items-start gap-3 mb-4">
                 <div className="w-10 h-10 bg-[#F59E0B] rounded-lg flex items-center justify-center text-black shrink-0 shadow-md">
                    <FileText size={20} />
                 </div>
                 <div>
                    <p className="text-xs font-black uppercase tracking-widest text-[#F59E0B]">Academy Brochure</p>
                    <p className="text-[10px] font-bold opacity-80 mt-0.5">Download our program details.</p>
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a 
                  href="/broucher.pdf" 
                  download 
                  className="flex items-center justify-center gap-2 bg-white text-black py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter hover:bg-[#F59E0B] transition-all border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-0.5"
                >
                  <Download size={12} /> Download
                </a>
                <button 
                  onClick={handleShareBrochure}
                  className="flex items-center justify-center gap-2 bg-black text-white py-2 rounded-xl text-[10px] font-black uppercase tracking-tighter hover:bg-slate-800 transition-all border-2 border-white/20 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)] active:shadow-none active:translate-y-0.5"
                >
                  <Share2 size={12} /> Share
                </button>
              </div>
            </div>
          </div>

          {/* 3. CONTACT INFO */}
          <div className="space-y-5">
            <h4 className="text-md font-[1000] uppercase tracking-tighter border-b-2 border-[#F59E0B] inline-block pb-1">
              Get in Touch
            </h4>
            <div className="space-y-4">
              <a href="tel:+919900514272" className="flex items-center gap-3 text-sm font-bold hover:text-[#F59E0B] transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <span>+91 99005 14272</span>
              </a>
              <a href="mailto:contact@priyarang.com" className="flex items-center gap-3 text-sm font-bold hover:text-[#F59E0B] transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <span className="break-all">contact@priyarang.com</span>
              </a>
              <div className="flex items-center gap-3 text-sm font-bold">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <span>Bengaluru, KA, India</span>
              </div>
            </div>
          </div>

          {/* 4. LOCATIONS */}
          <div className="space-y-5">
            <h4 className="text-md font-[1000] uppercase tracking-tighter border-b-2 border-[#F59E0B] inline-block pb-1">
              Presence
            </h4>
            <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
              <span className="text-[#F59E0B] font-black uppercase text-[10px] tracking-widest block mb-2">India Head Office</span>
              <p className="text-[10px] font-bold leading-relaxed opacity-90">
                PriyaRang Chess Academy, Seegehalli Main Rd, KR Puram, Bengaluru, Karnataka 560036
              </p>
            </div>
          </div>
        </div>

        {/* --- BOTTOM STRIP --- */}
        <div className="py-6 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4 -mx-4 sm:-mx-6 lg:-mx-12 px-4 sm:px-6 lg:px-12 bg-black/20">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-center md:text-left">
            © {new Date().getFullYear()} Priyarang Chess Academy.
          </p>
          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest">
            Made with <Heart size={12} className="fill-red-500 text-red-500 animate-pulse" /> by 
            <a 
              href="https://wa.me/917851988964" 
              target="_blank" 
              className="underline decoration-[#F59E0B] decoration-2 underline-offset-4 hover:text-[#F59E0B] transition-colors"
            >
              Jinesh Mehta
            </a>
          </div>
        </div>
      </div>

      {/* --- FLOATING ACTION BUTTONS --- */}
      <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="bg-white text-[#2563EB] p-3 rounded-xl border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:translate-y-0 active:shadow-none transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={24} strokeWidth={3} />
          </button>
        )}

        <a
          href="https://wa.me/919900514272?text=Hi%2C%20I%E2%80%99m%20interested%20in%20your%20online%20chess%20classes.%20Can%20you%20share%20more%20details%3F"
          target="_blank"
          className="bg-[#f2a134] text-white p-2 rounded-xl border-[3px] border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 active:translate-y-0 active:shadow-none transition-all"
          aria-label="Contact on WhatsApp"
        >
          <img
            src="/whatsapp.gif"
            alt="WhatsApp"
            className="w-8 h-8"
          />
        </a>
      </div>
    </footer>
  );
}