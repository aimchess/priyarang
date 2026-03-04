"use client";

import React from 'react';
import { 
  Trophy, 
  Award, 
  Star, 
  Target, 
  Users, 
  ShieldCheck,
  Globe,
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';

export default function AchievementsSection() {
  const milestones = [
    {
      year: '2024',
      title: 'Academy of the Year',
      description: 'Awarded for excellence in digital chess pedagogy by the Global Chess Council.',
      icon: <Trophy className="w-6 h-6 md:w-7 md:h-7" />,
      accent: '#2563EB',
      bg: 'bg-blue-50'
    },
    {
      year: '2023',
      title: '12+ FIDE Masters',
      description: 'Proudly produced a dozen FIDE-rated masters from our advanced training batches.',
      icon: <Award className="w-6 h-6 md:w-7 md:h-7" />,
      accent: '#EA580C',
      bg: 'bg-orange-50'
    },
    {
      year: '2022',
      title: 'Global Outreach',
      description: 'Expanded training presence to students across 50+ countries worldwide.',
      icon: <Globe className="w-6 h-6 md:w-7 md:h-7" />,
      accent: '#F59E0B',
      bg: 'bg-amber-50'
    },
    {
      year: '2021',
      title: 'Tournament Dominance',
      description: 'Students secured top-3 podium finishes in 100+ state and national events.',
      icon: <Target className="w-6 h-6 md:w-7 md:h-7" />,
      accent: '#1A1A1A',
      bg: 'bg-slate-100'
    },
  ];

  const stats = [
    { value: "10K+", label: "Champions", icon: Trophy, color: "#2563EB" },
    { value: "400+", label: "Expert Coaches", icon: Users, color: "#EA580C" },
    { value: "50+", label: "Countries", icon: Globe, color: "#F59E0B" },
    { value: "15+", label: "Years Exp", icon: Award, color: "#1A1A1A" },
  ];

  return (
    <section className="relative py-16 md:py-24 bg-white font-sans overflow-hidden">
      
      {/* --- GHOST BACKGROUND DECAL --- */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[6rem] sm:text-[12rem] md:text-[20rem] font-[1000] text-slate-50 leading-none select-none -z-0 tracking-tighter uppercase italic pointer-events-none text-center whitespace-nowrap opacity-60 sm:opacity-100">
        EXCELLENCE
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-20 space-y-4">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="h-1 w-8 md:w-12 bg-[#2563EB]"></div>
            <span className="text-[#8B5E3C] font-black text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.4em]">The Hall of Glory</span>
            <div className="h-1 w-8 md:w-12 bg-[#F59E0B]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-[1000] text-[#1A1A1A] leading-tight md:leading-[1.1] uppercase italic tracking-tighter">
            Our <span className="text-[#2563EB]">Legacy</span> of <span className="text-[#F59E0B]">Triumph.</span>
          </h2>
          <p className="text-slate-500 font-bold text-base md:text-lg max-w-2xl leading-snug">
            A testament to our relentless pursuit of strategic mastery and the success of our global community.
          </p>
        </div>

        {/* --- MILESTONE CARDS --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 md:mb-24">
          {milestones.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 border border-slate-100 shadow-2xl shadow-slate-200/50 group transition-all"
            >
              <div className="flex justify-between items-start mb-6 md:mb-8">
                <div 
                  className={`w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:rotate-6 ${item.bg}`}
                  style={{ color: item.accent }}
                >
                  {item.icon}
                </div>
                <span className="text-[10px] md:text-xs font-black text-slate-300 uppercase tracking-widest">{item.year}</span>
              </div>

              <h3 className="text-xl md:text-2xl font-[900] text-[#1A1A1A] uppercase tracking-tighter italic leading-none mb-3 md:mb-4">
                {item.title}
              </h3>
              <p className="text-xs md:text-sm font-bold text-slate-500 leading-snug">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* --- RECOGNITION STRIP (Dark Banner) --- */}
        <div className="bg-[#1A1A1A] rounded-[2rem] md:rounded-[3rem] p-8 md:p-14 mb-16 md:mb-24 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-[#2563EB]/10 rounded-full blur-[60px] md:blur-[80px] -z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative z-10">
            {[
              { title: 'Best Academy 2024', org: 'Global Chess Federation', icon: <ShieldCheck className="w-5 h-5" /> },
              { title: 'Excellence Award', org: 'International Arbiter Council', icon: <Star className="w-5 h-5" /> },
              { title: 'Top Ranked', org: 'Online Learning Summit', icon: <Zap className="w-5 h-5" /> },
            ].map((award, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#F59E0B] shrink-0">
                  {award.icon}
                </div>
                <div>
                  <h4 className="text-white font-black uppercase text-xs md:text-sm tracking-tight">{award.title}</h4>
                  <p className="text-slate-500 font-bold text-[9px] md:text-[10px] uppercase tracking-widest">{award.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- STATS SUMMARY (2x2 on Mobile, 4 Cols on Desktop) --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 pt-12 border-t border-slate-100">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center lg:items-start space-y-2 group">
              <div className="flex items-center gap-2 md:gap-3">
                <stat.icon className="w-5 h-5 md:w-6 md:h-6" style={{ color: stat.color }} strokeWidth={2.5} />
                <span className="text-3xl sm:text-4xl md:text-5xl font-[1000] text-[#1A1A1A] tracking-tighter leading-none">
                  {stat.value}
                </span>
              </div>
              <p className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] md:tracking-[0.3em] pl-1 text-center lg:text-left">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      
      </div>
    </section>
  );
}