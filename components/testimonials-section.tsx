"use client";

import React, { useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Quote,
  Star,
  ExternalLink 
} from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sangeeta",
    text: "My daughter has improved her game significantly after joining the classes. The teaching method is perfectly tailored to her level, and she enjoys every activity from tournaments to puzzles. Thank you for the wonderful support and techniques.",
    image: "/sangeeta.png", 
    country: "India",
    flag: "https://flagcdn.com/w160/in.png"
  },
  {
    id: 2,
    name: "Nilanjana Sarkar",
    text: "My daughter loves the classes conducted by the academy. She has learned so much from the teachers, who teach effortlessly with great patience. Every query is resolved with practical moves and clear logic. We are very happy with the progress.",
    image: "/nilanjana.png", 
    country: "India",
    flag: "https://flagcdn.com/w160/in.png"
  },
  {
    id: 3,
    name: "Yassar Sharaafath",
    text: "My 6-year-old son recently started chess classes and is thoroughly enjoying the experience. The passion and dedication shown by the mentor are remarkable. It's a fantastic environment for young beginners to develop a genuine love for the game.",
    image: "/yassar.png", 
    country: "India",
    flag: "https://flagcdn.com/w160/in.png"
  },
  {
    id: 4,
    name: "Manasa Chamarthi",
    text: "From day one, my son was actively engaged and asking questions with confidence. The 60-minute sessions are so interactive that kids never get bored. The modern teaching techniques and friendly materials make it the best way to learn chess.",
    image: "/manasa.png", 
    country: "India",
    flag: "https://flagcdn.com/w160/in.png"
  },
  {
    id: 5,
    name: "Smitha Vinod",
    text: "The structured curriculum and individual attention set Priyarang apart from others. My daughter's strategic thinking and rating improved significantly within six months. It is definitely one of the best chess academies for dedicated learning.",
    image: "/smitha.png", 
    country: "India",
    flag: "https://flagcdn.com/w160/in.png"
  }
];

export default function TestimonialSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'l' | 'r') => {
    if (scrollRef.current) {
      const amount = scrollRef.current.clientWidth > 768 ? 500 : 310;
      scrollRef.current.scrollBy({ left: dir === 'l' ? -amount : amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden font-sans">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-8 text-center md:text-left">
          <div className="space-y-3 md:space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-[#F59E0B] font-black text-[10px] md:text-xs uppercase tracking-[0.3em]">
                Parent Stories
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-[900] text-[#1A1A1A] leading-tight tracking-tighter uppercase italic">
              Trusted By <span className="text-[#F59E0B]">Parents</span>
            </h2>
          </div>

          <div className="flex gap-3 justify-center">
            <button 
              onClick={() => scroll('l')} 
              className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1"
              aria-label="Scroll Left"
            >
              <ChevronLeft className="w-6 h-6 md:w-7 md:h-7" strokeWidth={3} />
            </button>
            <button 
              onClick={() => scroll('r')} 
              className="w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] md:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1"
              aria-label="Scroll Right"
            >
              <ChevronRight className="w-6 h-6 md:w-7 md:h-7" strokeWidth={3} />
            </button>
          </div>
        </div>

        {/* --- TESTIMONIALS ROW --- */}
        <div 
          ref={scrollRef}
          className="flex gap-6 md:gap-12 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-16 px-2 scroll-pl-4 md:scroll-pl-0"
        >
          {testimonials.map((item) => (
            <div key={item.id} className="snap-start shrink-0 relative mt-16 md:mt-20">
              
              {/* Overlapping Top Graphics */}
              <div className="absolute -top-12 md:-top-16 left-1/2 -translate-x-1/2 z-20 w-32 h-32 md:w-44 md:h-44">
                 <div className="absolute inset-0 border-[2px] md:border-[3px] border-[#2563EB] rounded-[2rem] md:rounded-[2.5rem] rotate-[-6deg]" />
                 <div className="absolute inset-0 bg-[#F59E0B] rounded-[2rem] md:rounded-[2.5rem] rotate-[6deg]" />
                 <div className="absolute inset-0 rounded-full border-[3px] md:border-4 border-white overflow-hidden z-10 shadow-xl bg-slate-100">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                 </div>
              </div>

              {/* Main Testimonial Card - FIXED HEIGHT APPLIED HERE */}
              <div className="relative w-[290px] md:w-[480px] h-[450px] md:h-[520px] bg-white border-[2px] md:border-[3px] border-dashed border-[#F59E0B] rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-10 pt-24 md:pt-32 flex flex-col items-center text-center shadow-2xl shadow-orange-50">
                
                <Quote className="w-8 h-8 md:w-10 md:h-10 text-[#F59E0B] mb-4 md:mb-6 opacity-20 shrink-0" fill="currentColor" />

                {/* Text container with overflow management */}
                <div className="flex-1 overflow-y-auto no-scrollbar mb-4">
                  <p className="text-[#4A4A4A] text-sm md:text-lg font-bold leading-relaxed italic px-2">
                    "{item.text}"
                  </p>
                </div>

                {/* This section stays at the bottom due to flex-1 above */}
                <div className="w-full mt-auto">
                    {/* --- 5 STAR RATING --- */}
                    <div className="flex justify-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                        <Star 
                        key={i} 
                        className="w-4 h-4 md:w-5 md:h-5 text-[#F59E0B] fill-[#F59E0B]" 
                        />
                    ))}
                    </div>

                    {/* Author Name */}
                    <div className="mb-2">
                    <p className="text-[#1A1A1A] font-black text-lg md:text-xl uppercase tracking-tight">
                        — {item.name}
                    </p>
                    </div>
                </div>

                {/* Flag Pill */}
                <div className="absolute bottom-1 right-1 md:bottom-6 md:right-6 w-14 h-8 md:w-20 md:h-10 rounded-full border-2 border-[#E5E7EB] overflow-hidden shadow-md">
                   <img src={item.flag} alt="country" className="w-full h-full object-cover" />
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* --- VIEW MORE BUTTON --- */}
        <div className="flex justify-center mt-2">
            <a 
                href="https://share.google/4hrO73AuEb9MertWM" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 bg-black text-white px-8 py-4 md:px-10 md:py-5 rounded-2xl font-black uppercase tracking-widest text-sm md:text-base transition-all hover:-translate-x-1 hover:-translate-y-1 shadow-[4px_4px_0px_0px_#F59E0B] active:shadow-none active:translate-x-0 active:translate-y-0"
            >
                View More Reviews
                <ExternalLink className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </a>
        </div>
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}