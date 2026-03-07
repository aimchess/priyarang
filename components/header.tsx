"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sparkles } from "lucide-react";
import { useDemoModal } from "@/context/DemoContext";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { openDemoModal } = useDemoModal();
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" }, // Shortened slightly for better spacing
    { name: "Courses", href: "/courses" },
    { name: "Achievements", href: "/achievements" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Practice", href: "/practice" },
  ];

  return (
    <header className="fixed top-0 w-full z-[100] bg-white border-b-[6px] border-[#F1F5F9]">
      <div className="container mx-auto px-4 lg:px-6 xl:px-10 max-w-[1600px]">
        <div className="flex items-center justify-between h-16 sm:h-20 lg:h-24 gap-4">
          
          {/* LOGO - Now visible from lg up with responsive sizing */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 relative shrink-0">
              <Image
                src="/logo1.jpeg"
                alt="Priyarang Chess Academy Logo"
                fill
                className="object-contain rounded-full"
                priority
              />
            </div>
            <div className="hidden lg:flex flex-col">
  {/* Main Brand Name with Gradient */}
  <span className="text-xl xl:text-2xl font-[1000] leading-none uppercase tracking-tighter bg-[#f2a134] bg-clip-text text-transparent">
    Priyarang
  </span>
  
  {/* Subtitle with the Yellow Color and Elegant Spacing */}
  <span className="text-[9px] xl:text-[11px] font-black text-[#2563EB] tracking-[0.25em] uppercase mt-1 leading-none">
    Chess Academy
  </span>
</div>
          </Link>

          {/* DESKTOP NAV - Perfectly spaced for 8 items */}
          <nav className="hidden lg:flex items-center justify-center flex-grow gap-2 xl:gap-5 2xl:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 text-[11px] xl:text-[13px] 2xl:text-[15px] font-[900] uppercase tracking-wider transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#2563EB]"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#2563EB] rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP BUTTONS - Reduced padding on lg to prevent overflow */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4 shrink-0">
            <Link
              href="/contact"
              className="px-3 xl:px-6 py-2 xl:py-3 rounded-xl border-2 border-slate-200 text-slate-900 font-black text-[10px] xl:text-[12px] uppercase tracking-widest hover:border-slate-900 transition-all"
            >
              Contact
            </Link>

            <button
              onClick={openDemoModal}
              className="flex items-center gap-2 px-3 xl:px-6 py-2 xl:py-3 rounded-xl bg-[#f2a134] text-white font-black text-[10px] xl:text-[12px] uppercase tracking-widest shadow-[0_4px_0_#b45309] hover:shadow-[0_2px_0_#b45309] hover:translate-y-[2px] active:shadow-none transition-all"
            >
              <span className="hidden xl:inline">Book a Demo</span>
              <span className="xl:hidden">Demo</span>
              <Sparkles size={14} className="hidden sm:block" />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden p-2 bg-slate-50 rounded-xl border-2 border-slate-200 text-gray-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-white border-b-[6px] border-[#F1F5F9] shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1 p-4 sm:p-6 max-h-[85vh] overflow-y-auto">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-sm font-black uppercase tracking-widest p-4 rounded-xl flex items-center justify-between ${
                      isActive ? "text-[#2563EB] bg-blue-50" : "text-slate-700 active:bg-slate-50"
                    }`}
                  >
                    {link.name}
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />}
                  </Link>
                );
              })}
              <div className="h-px bg-slate-100 my-2"></div>
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-4 rounded-xl border-2 border-slate-200 text-slate-900 font-black uppercase tracking-widest text-sm"
              >
                Contact Us
              </Link>
              <button
                onClick={() => { openDemoModal(); setIsOpen(false); }}
                className="w-full py-4 rounded-xl bg-[#f2a134] text-white font-black uppercase tracking-widest text-sm shadow-[0_4px_0_#b45309]"
              >
                Book a Demo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}