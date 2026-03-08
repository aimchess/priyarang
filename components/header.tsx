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
    { name: "Services", href: "/services" },
    { name: "Courses", href: "/courses" },
    { name: "Achievements", href: "/achievements" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Practice", href: "/practice" },
  ];

  return (
    <header className="fixed top-0 w-full z-[100] bg-white border-b-[6px] border-[#F1F5F9]">
      <div className="w-full px-3 sm:px-4 lg:px-6 xl:px-12">
        <div className="flex items-center h-16 sm:h-20 lg:h-24">
          
          {/* --- LOGO (Visible on all screens now) --- */}
          <Link href="/" className="flex items-center gap-0 sm:gap-1 shrink-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 relative shrink-0">
              <Image
                src="/logo1.jpeg"
                alt="Logo"
                fill
                className="object-contain rounded-full border-2 border-slate-50 shadow-sm"
                priority
              />
            </div>
            
            {/* Text visibility fixed: removed 'hidden' */}
            <div className="flex flex-col">
              <span className="text-base sm:text-lg lg:text-xl font-[1000] leading-none uppercase tracking-tighter bg-gradient-to-r from-[#f2a134] to-[#f59e0b] bg-clip-text text-transparent">
                Priyarang
              </span>
              <span className="text-[7px] sm:text-[9px] lg:text-[10px] font-black text-[#2563EB] tracking-[0.15em] sm:tracking-[0.2em] uppercase mt-0.5 leading-none whitespace-nowrap">
                Chess Academy
              </span>
            </div>
          </Link>

          {/* --- DESKTOP NAV (Remains spread out) --- */}
          <nav className="hidden lg:flex flex-1 items-center justify-center px-4">
            <div className="flex items-center justify-between w-full max-w-[900px] gap-x-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative py-2 text-[11px] xl:text-[13px] font-[900] uppercase tracking-tighter xl:tracking-normal transition-all whitespace-nowrap hover:scale-105 ${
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

          {/* --- ACTION BUTTONS (Right Side Desktop) --- */}
          <div className="hidden lg:flex items-center gap-3 shrink-0 ml-4">
            <Link
              href="/contact"
              className="px-4 xl:px-5 py-2.5 rounded-xl border-2 border-slate-200 text-slate-900 font-black text-[11px] xl:text-[12px] uppercase tracking-widest hover:border-slate-900 transition-all"
            >
              Contact
            </Link>

            <button
              onClick={openDemoModal}
              className="flex items-center gap-2 px-4 xl:px-6 py-2.5 rounded-xl bg-[#f2a134] text-white font-black text-[11px] xl:text-[12px] uppercase tracking-widest shadow-[0_4px_0_#b45309] hover:shadow-[0_2px_0_#b45309] hover:translate-y-[2px] active:shadow-none transition-all"
            >
              <span className="xl:inline hidden">Book a Demo</span>
              <span className="xl:hidden inline">Demo</span>
              <Sparkles size={14} fill="white" />
            </button>
          </div>

          {/* MOBILE MENU BUTTON (Burger) */}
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
              
              {/* Mobile Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="py-3.5 text-center rounded-xl border-2 border-slate-200 text-slate-900 font-black uppercase text-[10px] tracking-widest"
                >
                  Contact
                </Link>
                <button
                  onClick={() => { openDemoModal(); setIsOpen(false); }}
                  className="py-3.5 rounded-xl bg-[#f2a134] text-white font-black uppercase text-[10px] tracking-widest shadow-[0_4px_0_#b45309]"
                >
                  Book Demo
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}