"use client";

import React, { useState } from "react";
import { 
  Plus, 
  Minus,
  HelpCircle,
  Trophy,
  MessageCircle,
  Sparkles,
  X,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqData = [
  {
    question: "What are the details of the course?",
    answer: "Our course includes 8 levels, 8 online classes per month (2 classes per week, 1 hour each), and weekly tournaments conducted on Saturdays and Sundays.",
  },
  {
    question: "Why online chess is better for kids?",
    answer: "Online chess offers instant game analysis, faster understanding of concepts, access to global tournaments from home, and interactive tools like digital puzzle races that keep kids engaged far longer than traditional boards.",
  },
  {
    question: "Will my child receive special attention in a group class?",
    answer: "We ensure every child gets a chance to answer questions and solve each puzzle through simultaneous practice activities or personal chat responses.",
  },
  {
    question: "How do you assess my child’s chess level at enrollment?",
    answer: "We conduct an assessment or demo class for every new student and recommend the most suitable level for your child.",
  },
  {
    question: "What is the right age to start?",
    answer: "At PriyaRang, we find 5 to 8 is the perfect 'golden age'. At this stage, children develop the cognitive ability to understand patterns while being young enough to build strong, lifelong focus. Generally, if a child is comfortable with single-digit addition and subtraction, they are ready to learn chess concepts beyond just piece movements.",
  },
  {
    question: "How can we enroll our child at PriyaRang Chess Academy?",
    answer: "To enroll your child at PriyaRang Chess Academy, simply get in touch with us. The process is straightforward, and our team will guide you every step of the way.",
  },
  // Hidden questions (will show in popup)
  {
    question: "Why PriyaRang Chess Academy?",
    answer: "We don’t just teach moves; we follow the world-class SkillMate™ curriculum with FIDE-rated masters, weekly internal leagues, and a fun, activity-based, and skill-development-focused approach.",
  },
  {
    question: "How many sessions does an absolute beginner need to start playing proper chess?",
    answer: "It typically takes around 24 sessions to gain a strong understanding of basic tactics, fundamental strategies and checkmates.",
  },
  {
    question: "What is the recommended frequency and schedule for chess classes?",
    answer: "We recommend two classes per week for optimal learning. Each class lasts 40 minutes for 1:1 classes and 1 hour for group classes with more than two students. For 1:1 classes, timings and schedules are flexible.",
  },
  {
    question: "How do you know when a child is ready for the next level?",
    answer: "We track each student’s progress through puzzle solving speed and accuracy, real game performance, and overall understanding of the level concepts. Only when the child is comfortable in these areas, we move them to the next level.",
  },
  {
    question: "Can my kid play offline tournaments after learning only online?",
    answer: "Yes. Practicing on a physical chessboard for some time will easily solve the board vision issue and help your child adjust smoothly to offline tournaments.",
  },
  {
    question: "Will students receive a certificate after completing the course?",
    answer: "Yes, we provide PriyaRang certified certificates upon course completion.",
  },
  {
    question: "What happens if my child misses a class?",
    answer: "If the absence is informed in advance, a video recording of the class will be shared so the student can catch up easily.",
  },
  {
    question: "What is the fee structure at PriyaRang Chess Academy?",
    answer: "The fee varies depending on whether you choose group classes, 1:1 sessions, and the number of sessions you book. Please contact us for detailed information.",
  },
  {
    question: "How can we make the fee payment to PriyaRang Chess Academy?",
    answer: "You can make the payment through our website's payment portal, or simply contact us for assistance.",
  },
  {
    question: "Are training materials provided?",
    answer: "Yes. We share custom study materials through Lichess Studies, created by us, accessible through our website for practice.",
  }
];
export default function PriyarangFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAllModal, setShowAllModal] = useState(false);

  // First 5 questions for the main UI
  const featuredFaqs = faqData.slice(0, 3);

  return (
    <section className="relative py-16 md:py-24 bg-[#F8FBFF] font-sans overflow-hidden">
      
      {/* --- GHOST BACKGROUND TEXT --- */}
      <div className="hidden lg:block absolute top-1/2 left-10 -translate-y-1/2 text-[15rem] font-[1000] text-blue-600/5 leading-none select-none -z-10 tracking-tighter uppercase italic">
        HELP
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* --- LEFT COLUMN: FAQ CONTENT --- */}
          <div className="lg:col-span-7 order-1">
            <div className="space-y-4 mb-10 md:mb-12 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-[#EBF2FF] px-4 py-2 rounded-full border border-blue-100 shadow-sm">
                <HelpCircle size={16} className="text-[#2563EB]" />
                <span className="text-[#2563EB] font-black text-[10px] md:text-xs uppercase tracking-[0.2em]">
                  Parent's Guide
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-[1000] text-slate-900 leading-none tracking-tighter uppercase">
                Common <span className="text-[#F59E0B]">Questions</span>
                <span className="text-[#2563EB]">?</span>
              </h2>
            </div>

            <div className="space-y-4 md:space-y-5">
              {featuredFaqs.map((item, index) => (
                <FaqItem 
                  key={index} 
                  item={item} 
                  isOpen={openIndex === index} 
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                />
              ))}

              {/* SEE ALL BUTTON */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowAllModal(true)}
                className="w-full mt-6 py-5 rounded-[2rem] bg-slate-900 text-white font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:bg-[#2563EB] transition-colors"
              >
                View More
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          {/* --- RIGHT COLUMN: BRANDED IMAGE --- */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 pt-6 md:pt-12 order-2">
            <div className="relative group max-w-[450px] mx-auto lg:max-w-none">
              <div className="absolute inset-0 border-[4px] md:border-[6px] border-[#2563EB] rounded-[2.5rem] md:rounded-[4rem] rotate-[-6deg] opacity-10" />
              <div className="absolute inset-0 bg-[#F59E0B] rounded-[2.5rem] md:rounded-[4rem] rotate-[4deg]" />
              
              <div className="relative border-[6px] md:border-[10px] border-white rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-2xl bg-white aspect-[4/5] z-10">
                <img 
                  src="/footer.webp" 
                  alt="Chess coaching support"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                <div className="absolute top-4 right-4 md:top-8 md:right-8 bg-[#2563EB] p-3 md:p-4 rounded-2xl md:rounded-3xl shadow-xl -rotate-12 border-[3px] md:border-4 border-white">
                  <Sparkles className="w-6 h-6 md:w-8 md:h-8 text-white fill-white" />
                </div>

                <div className="absolute bottom-4 left-0 right-0 md:bottom-8 px-4 md:px-6">
                  <div className="bg-slate-900 text-white p-4 md:p-5 rounded-[1.5rem] md:rounded-[2rem] border-2 border-white/20 flex items-center justify-between shadow-2xl">
                    <div className="pr-2">
                      <p className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-[#F59E0B] mb-1">Expert Advice</p>
                      <p className="text-xs md:text-sm font-black">Help Your Child Succeed</p>
                    </div>
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-[#2563EB] rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                       <MessageCircle className="w-5 h-5 md:w-6 md:h-6 text-white fill-current" />
                    </div>
                  </div>
                </div>
              </div>

              <motion.div 
                animate={{ rotate: [12, 8, 12] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 w-20 h-20 md:w-28 md:h-28 bg-[#2563EB] border-[6px] md:border-[8px] border-white rounded-full flex items-center justify-center shadow-2xl z-20"
              >
                <Trophy className="w-8 h-8 md:w-12 md:h-12 text-[#F59E0B] fill-current" />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* --- FULL LIST MODAL --- */}
      <AnimatePresence>
        {showAllModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAllModal(false)}
              className="absolute inset-0 bg-slate-900/80 backdrop-blur-md"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[2.5rem] md:rounded-[4rem] shadow-2xl overflow-hidden border-[6px] border-[#2563EB]"
            >
              {/* Modal Header */}
              <div className="sticky top-0 bg-white z-20 px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl md:text-3xl font-[1000] text-slate-900 uppercase tracking-tighter">
                    Full <span className="text-[#2563EB]">Knowledge</span> Base
                  </h3>
                  <p className="text-slate-500 font-bold text-xs md:text-sm uppercase tracking-widest">Everything Parents Need To Know</p>
                </div>
                <button 
                  onClick={() => setShowAllModal(false)}
                  className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <X size={24} strokeWidth={3} />
                </button>
              </div>

              {/* Modal Content - Scrollable */}
              <div className="overflow-y-auto p-6 md:p-8 max-h-[calc(90vh-120px)] space-y-4">
                {faqData.map((item, index) => (
                  <FaqItem 
                    key={`modal-${index}`} 
                    item={item} 
                    isOpen={openIndex === `modal-${index}`} 
                    onClick={() => setOpenIndex(openIndex === `modal-${index}` ? null : `modal-${index}`)}
                  />
                ))}
                <div className="h-10" /> {/* Spacer */}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Sub-component for individual FAQ items to keep code clean
function FaqItem({ item, isOpen, onClick }: { item: any, isOpen: boolean, onClick: () => void }) {
  return (
    <div 
      className={`group rounded-[2rem] md:rounded-[2.5rem] overflow-hidden transition-all duration-300 border-b-[4px] md:border-b-[6px] ${
        isOpen 
        ? 'bg-[#2563EB] border-blue-800 shadow-xl' 
        : 'bg-[#F59E0B] border-[#b45309] shadow-lg'
      }`}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between p-5 md:p-7 text-left"
      >
        <span className="font-black uppercase text-sm md:text-lg pr-4 tracking-tight leading-tight text-white drop-shadow-sm">
          {item.question}
        </span>
        
        <div className="shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-white flex items-center justify-center transition-all shadow-md group-active:scale-90">
          {isOpen 
            ? <Minus className="w-5 h-5 md:w-6 md:h-6 text-[#2563EB]" strokeWidth={4} /> 
            : <Plus className="w-5 h-5 md:w-6 md:h-6 text-[#F59E0B]" strokeWidth={4} />
          }
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-6 md:px-8 pb-6 md:pb-8">
              <div className="h-[2px] w-full mb-4 md:mb-6 bg-white/20 rounded-full" />
              <p className="font-bold text-sm md:text-base leading-relaxed text-white/90">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}