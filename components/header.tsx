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
    { name: "Our Services", href: "/services" },
    { name: "Courses", href: "/courses" },
    { name: "Achievements", href: "/achievements" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <header className="fixed top-0 w-full z-[100] bg-white border-b-[6px] border-[#F1F5F9]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-[1500px]">
        <div className="flex items-center justify-between h-16 sm:h-20 lg:h-24">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 relative shrink-0">
              <Image
                src="/logo1.jpeg"
                alt="Priyarang Chess Academy Logo"
                fill
                className="object-contain rounded-full"
                priority
              />
            </div>

            <div className="hidden xl:flex flex-col">
              <span className="text-lg font-black text-gray-900 leading-none uppercase tracking-tighter">
                Priyarang
              </span>
              <span className="text-[11px] font-bold text-[#4461d7] tracking-[0.1em] uppercase">
                Chess Academy
              </span>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-2 text-[14px] xl:text-[15px] font-black uppercase tracking-wider transition-colors ${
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

          {/* DESKTOP BUTTONS */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4 shrink-0">
            <Link
              href="/contact"
              className="px-5 xl:px-7 py-2.5 xl:py-3 rounded-2xl border-2 border-slate-200 text-slate-900 font-black text-[12px] xl:text-[13px] uppercase tracking-widest hover:border-slate-900 transition-all"
            >
              Contact Us
            </Link>

            <button
              onClick={openDemoModal}
              className="flex items-center gap-2 px-5 xl:px-7 py-3 rounded-2xl bg-[#f2a134] text-white font-black text-[12px] xl:text-[13px] uppercase tracking-widest shadow-[0_5px_0_#b45309] hover:shadow-[0_2px_0_#b45309] hover:translate-y-[3px] active:shadow-none transition-all"
            >
              Book a Demo
              <Sparkles size={16} />
            </button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden p-2 sm:p-3 bg-slate-50 rounded-xl border-2 border-slate-200 text-gray-900"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <X size={26} strokeWidth={3} />
            ) : (
              <Menu size={26} strokeWidth={3} />
            )}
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
            transition={{ duration: 0.25 }}
            className="absolute top-full left-0 w-full bg-white border-b-[6px] border-[#F1F5F9] shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-3 p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
              
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-base sm:text-lg font-black uppercase tracking-widest p-4 rounded-2xl flex items-center justify-between ${
                      isActive
                        ? "text-[#2563EB] bg-[#F8FBFF]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <div className="w-2 h-2 rounded-full bg-[#2563EB]" />
                    )}
                  </Link>
                );
              })}

              <div className="h-[2px] bg-slate-100 my-3"></div>

              {/* CONTACT BUTTON (Now Added for Mobile) */}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-4 rounded-2xl border-2 border-slate-200 text-slate-900 font-black uppercase tracking-widest text-base hover:border-slate-900 transition-all"
              >
                Contact Us
              </Link>

              {/* BOOK DEMO BUTTON */}
              <button
                onClick={() => {
                  openDemoModal();
                  setIsOpen(false);
                }}
                className="w-full py-4 sm:py-5 rounded-[2rem] bg-[#f2a134] text-white font-black uppercase tracking-widest text-base sm:text-lg shadow-[0_6px_0_#b45309] active:shadow-none active:translate-y-1 transition-all"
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