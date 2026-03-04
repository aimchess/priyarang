"use client";

import React from "react";
import { 
  Calendar, 
  Clock, 
  Target,
  BookOpen,
  Trophy,
  Sparkles,
  ChevronRight,
  ArrowRight,
  Star,
  Zap,
  Medal,
  CheckCircle2
} from "lucide-react";
import { motion } from "framer-motion";
import { useDemoModal } from "@/context/DemoContext";

export default function BookDemoPage() {
  const { openDemoModal } = useDemoModal();

  const features = [
    { icon: <Clock size={28} />, text: "30-Min Session", subtext: "Live with an expert coach", color: "bg-white" },
    { icon: <Target size={28} />, text: "Skill Assessment", subtext: "Personalized feedback", color: "bg-yellow-400" },
    { icon: <BookOpen size={28} />, text: "Sample Lesson", subtext: "Experience our teaching", color: "bg-white" },
    { icon: <Trophy size={28} />, text: "Growth Roadmap", subtext: "Custom learning plan", color: "bg-yellow-400" },
  ];

  const successStories = [
    { 
      name: "Aarav Mehta", 
      achievement: "U-12 State Champion", 
      rating: "+400 points in 6 months",
      avatar: "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=400"
    },
    { 
      name: "Diya Sharma", 
      achievement: "Rapid Rating 1650+", 
      rating: "First win in 3 months",
      avatar: "https://images.unsplash.com/photo-1517021897933-0e0319cfbc28?q=80&w=400"
    },
    { 
      name: "Rohan Patel", 
      achievement: "National Finalist 2024", 
      rating: "Beginner to Champion",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400"
    },
  ];

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-yellow-400 selection:text-black overflow-hidden pt-20">
      
      {/* --- 5 PREMIUM BACKGROUND DOODLES --- */}
      <motion.div animate={{ y: [0, -30, 0] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-10 left-[5%] w-16 h-16 rounded-full bg-yellow-400 border-4 border-black z-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" />
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute bottom-10 right-[10%] w-32 h-32 rounded-full border-4 border-dashed border-black/10 z-0" />
      <div className="absolute top-1/2 right-[-20px] w-20 h-20 rounded-full bg-black/5 z-0" />
      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity }} className="absolute top-24 right-[25%] text-yellow-500 opacity-20 z-0"><Zap size={100} /></motion.div>
      <div className="absolute bottom-20 left-[15%] w-40 h-40 rounded-full bg-yellow-400/5 z-0" />

      {/* Ghost Background Decal */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[15rem] font-black text-gray-50 leading-none select-none -z-10 tracking-tighter uppercase italic text-center">
        DEMO
      </div>

      {/* --- FEATURES SECTION --- */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center mb-20">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles size={18} className="text-yellow-500 fill-current" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black">Preview Mastery</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-black leading-none uppercase italic">
              What You'll <br />
              <span className="bg-black text-white px-3 border-4 border-black shadow-[8px_8px_0px_0px_rgba(253,224,71,1)]">Experience.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -8 }}
                className={`relative p-8 border-4 border-black rounded-[2.5rem] transition-all duration-300 ${feature.color} ${index % 2 === 0 ? 'shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]' : 'shadow-[8px_8px_0px_0px_rgba(253,224,71,1)]'} hover:shadow-none hover:translate-x-1 hover:translate-y-1`}
              >
                <div className="w-16 h-16 rounded-2xl border-2 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] bg-white text-black">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-black uppercase italic leading-tight mb-2">{feature.text}</h3>
                <p className="text-xs font-bold text-gray-500 uppercase tracking-tight">{feature.subtext}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SUCCESS STORIES --- */}
      <section className="py-24 border-t-4 border-black bg-gray-50 relative">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-2 border-4 border-black rounded-xl font-black uppercase italic -translate-y-1/2 shadow-[6px_6px_0px_0px_rgba(253,224,71,1)]">
            Hall of Fame
         </div>

        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-8">
            {successStories.map((student, index) => (
              <div 
                key={index} 
                className="bg-white border-4 border-black p-8 rounded-[2.5rem] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-default group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-yellow-400 rounded-full translate-x-1 translate-y-1 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform"></div>
                    <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-full object-cover border-4 border-black grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <div>
                    <h3 className="font-black text-black uppercase italic leading-none">{student.name}</h3>
                    <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest mt-1">{student.achievement}</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-gray-600 italic leading-relaxed mb-6">"{student.rating}"</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} className="text-black fill-yellow-400" />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FINAL CTA SECTION --- */}
      <section className="py-24 bg-black relative">
        <div className="absolute inset-0 opacity-5">
           <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(white 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
        </div>

        <div className="container mx-auto px-4 max-w-4xl relative z-10 text-center">
          <motion.div 
            animate={{ rotate: [-1, 1, -1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-flex items-center gap-2 bg-yellow-400 border-4 border-black px-6 py-2 rounded-xl mb-10 shadow-[6px_6px_0px_0px_rgba(255,255,255,1)]"
          >
            <Zap size={18} className="text-black fill-current" />
            <span className="text-xs font-black uppercase tracking-widest text-black">Limited Slots This Week</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-7xl font-black text-white uppercase italic leading-[0.9] mb-12">
            Ready to <span className="text-yellow-400 underline decoration-white decoration-8 underline-offset-8">Transform</span> Your Game?
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              onClick={openDemoModal}
              className="group bg-yellow-400 text-black border-4 border-black font-black uppercase italic py-6 px-12 rounded-2xl text-lg flex items-center gap-3 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              <Calendar size={24} strokeWidth={3} />
              <span>Book Free Demo Now</span>
              <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
            
            <button className="group border-4 border-white text-white font-black uppercase italic py-6 px-12 rounded-2xl text-lg flex items-center gap-3 hover:bg-white hover:text-black transition-all">
              <span>View All Programs</span>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}