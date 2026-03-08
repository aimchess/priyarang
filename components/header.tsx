"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles, Mail, Phone } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false); // Track scroll state
  const { openDemoModal } = useDemoModal();
  const pathname = usePathname();

  // Listen for scroll events
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      
      {/* --- TOP CONTACT BAR (Hides on Scroll) --- */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="bg-[#2563EB] text-white overflow-hidden"
          >
            <div className="py-2.5 px-2 sm:px-6 lg:px-12 border-b border-white/10">
              <div className="max-w-[1440px] mx-auto flex flex-nowrap justify-center sm:justify-end items-center gap-x-3 sm:gap-x-6">
                {/* Email */}
                <a href="mailto:info@priyarang.com" className="flex items-center gap-1.5 hover:text-blue-100 transition-colors shrink-0">
                  <Mail size={12} className="text-white sm:w-3.5 sm:h-3.5" />
                  <span className="text-[9px] sm:text-[11px] font-black uppercase tracking-tight sm:tracking-widest whitespace-nowrap">
                    info@priyarang.com
                  </span>
                </a>

                <div className="w-[1px] h-3 bg-white/20 sm:hidden" />

                {/* Phone */}
                <a href="tel:+919152022123" className="flex items-center gap-1.5 hover:text-blue-100 transition-colors shrink-0">
                  <Phone size={12} className="text-white sm:w-3.5 sm:h-3.5" />
                  <span className="text-[9px] sm:text-[11px] font-black uppercase tracking-tight sm:tracking-widest whitespace-nowrap">
                    +91 91520 22123
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full px-3 sm:px-4 lg:px-6 xl:px-12">
        {/* The main navbar height shrinks slightly on scroll for a premium feel */}
        <div className={`flex items-center transition-all duration-300 ${isScrolled ? 'h-14 sm:h-16 lg:h-20' : 'h-16 sm:h-20 lg:h-24'}`}>
          
          {/* --- LOGO --- */}
          <Link href="/" className="flex items-center gap-0 sm:gap-1 shrink-0">
            <div className={`relative shrink-0 transition-all duration-300 ${isScrolled ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14'}`}>
              <Image
                src="/logo1.jpeg"
                alt="Logo"
                fill
                className="object-contain rounded-full border-2 border-slate-50 shadow-sm"
                priority
              />
            </div>
            
            <div className="flex flex-col">
              <span className={`font-[1000] leading-none uppercase tracking-tighter bg-gradient-to-r from-[#f2a134] to-[#f59e0b] bg-clip-text text-transparent transition-all duration-300 ${isScrolled ? 'text-sm sm:text-base' : 'text-base sm:text-lg lg:text-xl'}`}>
                Priyarang
              </span>
              <span className={`font-black text-[#2563EB] tracking-[0.15em] uppercase mt-0.5 leading-none whitespace-nowrap transition-all duration-300 ${isScrolled ? 'text-[6px] sm:text-[8px]' : 'text-[7px] sm:text-[9px] lg:text-[10px]'}`}>
                Chess Academy
              </span>
            </div>
          </Link>

          {/* --- DESKTOP NAV --- */}
          <nav className="hidden lg:flex flex-1 items-center justify-center px-4">
            <div className="flex items-center justify-between w-full max-w-[900px] gap-x-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative py-2 text-[11px] xl:text-[13px] font-[900] uppercase tracking-tighter transition-all whitespace-nowrap hover:scale-105 ${
                      isActive ? "text-[#2563EB]" : "text-slate-500 hover:text-slate-900"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="nav-underline"
                        className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                      />
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* --- ACTION BUTTONS --- */}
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
              <span className="xl:inline hidden">Book a Demo</span>
              <span className="xl:hidden inline">Demo</span>
              <Sparkles size={14} fill="white" />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden ml-auto p-2.5 bg-slate-50 rounded-xl border-2 border-slate-200 text-gray-900 active:bg-slate-100 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} strokeWidth={3} /> : <Menu size={22} strokeWidth={3} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-white border-b-[6px] border-[#F1F5F9] shadow-2xl lg:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-1 p-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`text-xs font-black uppercase tracking-[0.2em] p-4 rounded-xl flex items-center justify-between ${
                    pathname === link.href ? "text-[#2563EB] bg-blue-50 border-l-4 border-[#2563EB]" : "text-slate-700"
                  }`}
                >
                  {link.name}
                  {pathname === link.href && <Sparkles size={14} className="text-[#2563EB]" />}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}