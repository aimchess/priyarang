"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, Mail, Phone, ChevronRight } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { openDemoModal } = useDemoModal();
  const pathname = usePathname();

  // 1. Handle Scroll Effect for Header Styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 2. Prevent Background Scroll when Mobile Menu is Open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Courses", href: "/courses" },
    { name: "Achievements", href: "/achievements" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Practice", href: "/practice" },
  ];

  return (
    <header className="fixed top-0 w-full z-[100] bg-white border-b-[6px] border-[#F1F5F9] transition-all duration-300">
      
      {/* --- TOP CONTACT BAR (Now Visible on Mobile and Desktop) --- */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#2563EB] text-white overflow-hidden"
          >
            {/* Added px-4 for mobile and flex-wrap so it fits smaller screens */}
            <div className="py-2 px-4 lg:py-2.5 lg:px-12 border-b border-white/10">
              <div className="max-w-[1440px] mx-auto flex flex-wrap justify-center lg:justify-end items-center gap-x-4 gap-y-1 lg:gap-x-6">
                <a href="mailto:info@priyarang.com" className="flex items-center gap-1.5 hover:text-blue-100 transition-colors">
                  <Mail size={12} className="lg:w-[14px]" />
                  <span className="text-[9px] lg:text-[11px] font-black uppercase tracking-widest">info@priyarang.com</span>
                </a>
                <a href="tel:+919900514272" className="flex items-center gap-1.5 hover:text-blue-100 transition-colors">
                  <Phone size={12} className="lg:w-[14px]" />
                  <span className="text-[9px] lg:text-[11px] font-black uppercase tracking-widest">+91 99005 14272</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full px-4 lg:px-6 xl:px-12">
        <div className={`flex items-center justify-between transition-all duration-300 ${isScrolled ? 'h-16 lg:h-20' : 'h-20 lg:h-24'}`}>
          
          {/* --- LOGO --- */}
          <Link href="/" className="flex items-center gap-1 shrink-0">
            <div className={`relative shrink-0 transition-all duration-300 ${isScrolled ? 'w-10 h-10' : 'w-12 h-12 lg:w-14 lg:h-14'}`}>
              <Image
                src="/logo1.jpeg"
                alt="Logo"
                fill
                className="object-contain rounded-full border-2 border-slate-50 shadow-sm"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className={`font-[1000] leading-none uppercase tracking-tighter bg-gradient-to-r from-[#f2a134] to-[#f59e0b] bg-clip-text text-transparent transition-all duration-300 ${isScrolled ? 'text-base' : 'text-lg lg:text-xl'}`}>
                PriyaRang
              </span>
              <span className={`font-black text-[#2563EB] tracking-[0.15em] uppercase mt-0.5 leading-none whitespace-nowrap transition-all duration-300 ${isScrolled ? 'text-[8px]' : 'text-[9px] lg:text-[10px]'}`}>
                Chess Academy
              </span>
            </div>
          </Link>

          {/* --- DESKTOP NAV (Hidden on Mobile) --- */}
          <nav className="hidden lg:flex flex-1 items-center justify-center px-4">
            <div className="flex items-center justify-between w-full max-w-[900px] gap-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-2 text-[11px] xl:text-[13px] font-[900] uppercase tracking-tighter transition-all hover:scale-105 ${
                    pathname === link.href ? "text-[#2563EB]" : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                  {pathname === link.href && (
                    <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full" />
                  )}
                </Link>
              ))}
            </div>
          </nav>

          {/* --- DESKTOP ACTION BUTTONS (Hidden on Mobile) --- */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 ml-4">
            <Link
              href="/contact"
              className="px-4 py-2 rounded-xl border-2 border-slate-200 text-slate-900 font-black text-[11px] uppercase tracking-widest hover:border-slate-900 transition-all"
            >
              Contact
            </Link>

            <button
              onClick={openDemoModal}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f2a134] text-white font-black text-[11px] uppercase tracking-widest shadow-[0_4px_0_#b45309] hover:shadow-[0_2px_0_#b45309] hover:translate-y-[2px] active:shadow-none transition-all"
            >
              <span>Book a Demo</span>
              <Sparkles size={14} fill="white" />
            </button>
          </div>

          {/* --- MOBILE MENU TOGGLE --- */}
          <button
            className="lg:hidden ml-auto p-2.5 bg-slate-50 rounded-xl border-2 border-slate-200 text-gray-900 active:bg-slate-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} strokeWidth={3} /> : <Menu size={22} strokeWidth={3} />}
          </button>
        </div>
      </div>

      {/* --- MOBILE DRAWER (Scrollable Sidebar) --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white border-b-[6px] border-[#F1F5F9] shadow-2xl lg:hidden overflow-y-auto max-h-[calc(100vh-5rem)]"
          >
            <div className="flex flex-col gap-1 p-5 pb-12">
              {/* Navigation Links */}
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-xs font-black uppercase tracking-[0.2em] p-4 rounded-xl flex items-center justify-between transition-colors ${
                    pathname === link.href ? "text-[#2563EB] bg-blue-50 border-l-4 border-[#2563EB]" : "text-slate-700 active:bg-slate-50"
                  }`}
                >
                  {link.name}
                  <ChevronRight size={14} className={pathname === link.href ? "text-[#2563EB]" : "opacity-20"} />
                </Link>
              ))}

              {/* --- MOBILE SIDEBAR ACTION BUTTONS --- */}
              <div className="mt-4 pt-6 border-t border-slate-100 flex flex-col gap-3">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-4 rounded-2xl border-2 border-slate-200 text-slate-900 font-black text-[11px] uppercase tracking-widest text-center active:bg-slate-50 transition-all"
                >
                  Contact Us
                </Link>

                <button
                  onClick={() => { 
                    setIsOpen(false); 
                    setTimeout(openDemoModal, 300); 
                  }}
                  className="w-full py-4 rounded-2xl bg-[#f2a134] text-white font-black text-[11px] uppercase tracking-widest shadow-[0_4px_0_#b45309] flex items-center justify-center gap-2 active:translate-y-1 active:shadow-none transition-all"
                >
                  Book a Free Demo
                  <Sparkles size={16} fill="white" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}