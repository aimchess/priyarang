"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Star, 
  BookOpen, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Maximize2,
  Calendar,
  LayoutGrid
} from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
  title: string;
  description: string;
  // span is no longer needed for rendering but kept in interface to avoid TS errors with your existing data
  span?: string;
}

const categories = [
  { id: "all", name: "All Moments", icon: LayoutGrid },
  { id: "tournaments", name: "Tournaments", icon: Trophy },
  { id: "certificate", name: "Certificates", icon: Star },
  { id: "events", name: "Events", icon: BookOpen },
];

const galleryImages: GalleryImage[] = [
  { id: 1, src: "/12.jpeg", alt: "Chess Tournament", category: "tournaments", title: "Our Champions", description: "Our students winning at every stage." },
  { id: 2, src: "/cert2.jpeg", alt: "Beginner Chess Class", category: "certificate", title: "Completion Certificate", description: "Official certification." },
  { id: 3, src: "/19.jpeg", alt: "Fide Arbiter", category: "tournaments", title: "Young prodigy", description: "Young students winning medals." },
  { id: 4, src: "/cert3.jpeg", alt: "Chess Workshop", category: "certificate", title: "Tournament Certificate", description: "Students getting recognized for their achievements." },
  { id: 5, src: "/cert1.jpeg", alt: "Chess Workshop", category: "certificate", title: "Completion Certificate", description: "Official certification." },
  { id: 6, src: "/11.jpeg", alt: "Award Ceremony", category: "tournaments", title: "Award Ceremony", description: "Awarding the top performers of the season." },
  { id: 7, src: "/14.jpeg", alt: "Tournament Hall", category: "tournaments", title: "Intense Battles", description: "The atmosphere of the tournaments." },
  { id: 8, src: "/15.jpeg", alt: "Trophy", category: "tournaments", title: "The Gold Standard", description: "Taking home the prestigious gold trophy." },
  { id: 28, src: "/image.jpeg", alt: "Chess Workshop", category: "events", title: "International Interaction", description: "Connecting with chess enthusiasts worldwide." },
  { id: 29, src: "/gal.jpeg", alt: "Chess Workshop", category: "tournaments", title: "Young Champion", description: "Top student." },
    { id: 30, src: "/gal2.jpeg", alt: "Chess Workshop", category: "tournaments", title: "Outstanding Performance", description: "Promising talent." },
  { id: 9, src: "/13.jpeg", alt: "Trophy", category: "tournaments", title: "Tournament Experiences", description: "Celebrating consistent tournament success." },
  { id: 10, src: "/17.jpeg", alt: "Fide Arbiter", category: "tournaments", title: "Official Certification", description: "Official certification ceremony with international arbiters." },
  { id: 11, src: "/18.jpeg", alt: "Chess Workshop", category: "events", title: "Podium Finish", description: "Deep dive into tactics." },
  { id: 12, src: "/16.jpeg", alt: "Award Ceremony", category: "events", title: "Award Ceremony", description: "Awarding the top performers of the season." },
  { id: 13, src: "/24.jpeg", alt: "Tournament Hall", category: "tournaments", title: "Young Champions", description: "Winning tournaments." },
  { id: 14, src: "/21.jpeg", alt: "Trophy", category: "tournaments", title: "The Gold Standard", description: "Taking home the prestigious gold trophy." },
  { id: 15, src: "/22.jpeg", alt: "Trophy", category: "events", title: "Young champions", description: "Celebrating consistent tournament success." },
  { id: 4, src: "/image.png", alt: "Chess Workshop", category: "certificate", title: "Tournament Certificate", description: "Students getting recognized for their achievements." },
  { id: 16, src: "/25.jpeg", alt: "Fide Arbiter", category: "events", title: "Our champions", description: "Winning at all Levels." },
  { id: 17, src: "/26.jpeg", alt: "Chess Workshop", category: "tournaments", title: "Awarding Champions.", description: "Students Bringing glory." },
  { id: 18, src: "/30.jpeg", alt: "Award Ceremony", category: "events", title: "International Glory", description: "Awarding the top performers of the season." },
  { id: 19, src: "/28.jpeg", alt: "Trophy", category: "tournaments", title: "The Silver Standard", description: "Taking home the prestigious Silver trophy." },
  { id: 20, src: "/29.jpeg", alt: "Trophy", category: "tournaments", title: "Young champions", description: "Celebrating consistent tournament success." },
  { id: 21, src: "/27.jpeg", alt: "Fide Arbiter", category: "tournaments", title: "Tournament Excellence", description: "Winning at International Levels." },
  { id: 22, src: "/31.jpeg", alt: "Chess Workshop", category: "events", title: "Chamions Competing.", description: "Students Bringing glory." },
  { id: 23, src: "/32.jpeg", alt: "Award Ceremony", category: "events", title: "Young Champions Bringing Glory", description: "Top performers of the season." },  
  { id: 24, src: "/33.jpeg", alt: "Chess Workshop", category: "tournaments", title: "Tournament Champions.", description: "Champions learning and winning." },
  { id: 25, src: "/34.jpeg", alt: "Award Ceremony", category: "tournaments", title: "Young Champions winning major tournaments.", description: "Top performances." },   
   { id: 26, src: "/cert5.jpeg", alt: "Chess Workshop", category: "certificate", title: "Tournament Certificate", description: "Students getting recognized for their achievements." },
    { id: 27, src: "/cert6.jpeg", alt: "Chess Workshop", category: "certificate", title: "Tournament Certificate", description: "Students getting recognized for their achievements." },   
];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (selectedImage) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [selectedImage]);

  const filteredImages = selectedCategory === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const navigateImage = (direction: 'next' | 'prev', e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedImage) return;
    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id);
    let newIndex = direction === 'next' 
      ? (currentIndex + 1) % filteredImages.length 
      : (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setSelectedImage(filteredImages[newIndex]);
  };

  return (
    <section className="py-12 md:py-24 bg-slate-50 font-sans overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        
        {/* --- Header & Filter --- */}
        <div className="flex flex-col items-center mb-10 md:mb-16 space-y-6 md:space-y-8">
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 md:px-6 py-2 md:py-2.5 rounded-full text-[10px] md:text-xs font-[900] uppercase tracking-widest transition-all ${
                  selectedCategory === cat.id 
                  ? "bg-[#2563EB] text-white shadow-lg shadow-blue-200" 
                  : "bg-white text-slate-500 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                <cat.icon className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className={selectedCategory === cat.id ? "block" : "hidden sm:block"}>{cat.name}</span>
                {selectedCategory !== cat.id && <span className="sm:hidden">{cat.name.split(' ')[0]}</span>}
              </button>
            ))}
          </div>
        </div>

        {/* --- UNIFORM GRID (No Spans) --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image) => (
              <motion.div 
                layout
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative rounded-[1.5rem] md:rounded-[2rem] overflow-hidden cursor-pointer bg-white shadow-xl shadow-slate-200/50 aspect-[4/5] sm:aspect-square"
                onClick={() => setSelectedImage(image)}
              >
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                   <div className="flex items-center gap-2 mb-2">
                     <span className="bg-[#F59E0B] text-white text-[8px] md:text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest">
                        {image.category}
                     </span>
                   </div>
                   <h3 className="text-white text-lg font-[900] uppercase italic tracking-tighter leading-tight">
                     {image.title}
                   </h3>
                   <div className="mt-2 flex items-center justify-between">
                      <p className="text-white/70 text-[9px] font-bold uppercase tracking-widest">View Moment</p>
                      <Maximize2 className="w-4 h-4 text-[#F59E0B]" />
                   </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* --- Lightbox Modal Remains the same --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/98 backdrop-blur-xl p-4 md:p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-4 right-4 md:top-8 md:right-8 text-white hover:text-[#F59E0B] transition-colors z-[110]"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-7 h-7 md:w-8 md:h-8" />
            </button>

            <button 
              onClick={(e) => navigateImage('prev', e)} 
              className="hidden sm:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all bg-white/5 p-3 md:p-4 rounded-full border border-white/10"
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" strokeWidth={3} />
            </button>
            <button 
              onClick={(e) => navigateImage('next', e)} 
              className="hidden sm:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all bg-white/5 p-3 md:p-4 rounded-full border border-white/10"
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8" strokeWidth={3} />
            </button>

            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl max-w-6xl w-full max-h-[90vh] md:max-h-[85vh] flex flex-col md:flex-row overflow-y-auto no-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full md:w-2/3 bg-slate-100 flex items-center justify-center overflow-hidden h-64 sm:h-80 md:h-auto shrink-0">
                 <img src={selectedImage.src} alt={selectedImage.alt} className="w-full h-full object-cover" />
              </div>

              <div className="w-full md:w-1/3 p-6 sm:p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4 md:mb-6">
                  <span className="w-6 md:w-8 h-1 bg-[#2563EB]"></span>
                  <span className="text-[10px] md:text-xs font-[1000] text-[#2563EB] uppercase tracking-widest">
                    {selectedImage.category}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-[1000] text-slate-900 uppercase italic leading-[1] md:leading-[0.9] mb-4 md:mb-6 tracking-tighter">
                  {selectedImage.title}
                </h3>
                <p className="text-slate-500 font-bold text-sm md:text-base leading-relaxed mb-6 md:mb-10">
                  {selectedImage.description}
                </p>
                
                <div className="pt-6 md:pt-8 border-t border-slate-100 flex items-center gap-4">
                   <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 text-[#F59E0B] rounded-xl md:rounded-2xl flex items-center justify-center">
                      <Calendar className="w-5 h-5 md:w-6 md:h-6" />
                   </div>
                   <div>
                     <p className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Established</p>
                     <p className="text-xs md:text-sm font-bold text-slate-900">PriyaRang 2010</p>
                   </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}