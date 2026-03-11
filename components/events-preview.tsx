"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trophy, BookOpen, X, Star, Zap } from 'lucide-react';

const courses = [
  {
    title: "Basic",
    level: "Level 1",
    subtitle: "Building focus & awareness through chess.",
    image: "/pawn.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#2563EB]", btn: "bg-[#2563EB]", btnShadow: "shadow-[0_6px_0_#1E40AF]", accent: "bg-[#2563EB]/10", border: "border-[#2563EB]", halo: "from-[#2563EB]/20"
    },
    points: [
      "Introduction to Chess", "Rules & Language of Chess", "Piece Values and Notations", 
      "Capture, Attack and Defense", "Mini Games", "Board Vision & Tactical Vision", 
      "Forcing Moves", "Counting Attackers & Defenders"
    ],
    months: [
      { name: "Month 1", topics: ["Introduction to chess & pieces", "Board fundamentals", "Piece values and Notations", "Capture and attack", "Board vision to find all captures", "Safe and unsafe moves", "Cooperation squares", "Mini games - Tom and Jerry, pawn wars etc", "Protected, unprotected and hanging pieces", "Board vision using piece power and safety", "Defense - Save a piece", "Exchange of pieces with profit and loss", "Counting", "Check, escape from check", "Board vision to find all checks", "Checkmate with puzzles"] },
      { name: "Month 2", topics: ["Stalemate with puzzles", "Checkmate process - Single queen mate, Ladder mate, railroad mate", "Tactical vision with alignment", "Double attack and fork", "Pin and Skewer", "Discovered attack", "Double check", "Remove the guard and deflection", "Trapping", "CCT - Forcing moves in chess and Puzzle race"] },
      { name: "Month 3", topics: ["Drawing tactics - Stalemate and perpetual check", "Promotion - encashing and defense.", "Passed pawn & breakthrough.", "En-passant with puzzles", "Castling and back-rank checkmate", "Save a piece with ABCDEF options", "Escape from Double attack, pin and skewer", "Defend against checkmate", "Draws in chess"] }
    ]
  },
  {
    title: "Beginner",
    level: "Level 2",
    subtitle: "Mastering opening principles and basic tactics.",
    image: "/knight.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#D97706]", btn: "bg-[#F59E0B]", btnShadow: "shadow-[0_6px_0_#B45309]", accent: "bg-[#F59E0B]/10", border: "border-[#F59E0B]", halo: "from-[#F59E0B]/20"
    },
    points: [
      "Phases of a Chessgame", "Opening Principles", "Checkmates in the Opening", "First Game Preparation", "Thinking(CCT)",
      "Positional Play",
      "Elementary Endgames", "Beginner Tactics"
    ],
    months: [
      { name: "Month 1", topics: ["Opening principles", "Fools mate, scolar's mate", "Handling checks in the opening, counting developement, Golden rules in the opening", "First game and weekly tournament preparation", "Phases of a chessgame with puzzles", "Pawn race and Square of the pawn", "Elementary endgames 1 & 2"] },
      { name: "Month 2", topics: ["Opposition and perfect position", "Key squares", "Box mate", "Positional features - Bishop, Rook, Pawn, Knight, Queen, King", "Exchange principles with puzzles", "Tempo and Space with puzzles", "Active and passive defense"] },
      { name: "Month 3", topics: ["Tactics revision 1 & 2", "New Tactics - Cross pin, reinforce the attack", "Overload", "X-ray attack and defense", "Book draws", "Interference", "Clearance"] },
      { name: "Month 4", topics: ["Opening lines", "Intermediate move", "Mate threat", "Attraction", "Cross-check", "Blockade", "Annhilation of defense", "Desparado"] },
      { name: "Month 5", topics: ["Weak back-rank", "Quiet move", "Zugzwang", "Decoy", "Setup tactics 1, 2 & 3"] },
      { name: "Month 6", topics: ["Defend against tactics 1 & 2", "Defend against checkmate 1 & 2", "MateInOne puzzles", "MateInTwo puzzles 1 & 2", "Time management & thinking"] }
    ]
  },
  {
    title: "Novice",
    level: "Level 3",
    subtitle: "Developing pattern recognition and visualization.",
    image: "/bishop.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#16A34A]", btn: "bg-[#10B981]", btnShadow: "shadow-[0_6px_0_#047857]", accent: "bg-[#10B981]/10", border: "border-[#10B981]", halo: "from-[#10B981]/20"
    },
    points: [
      "Advanced Opening Principles","Middlegame Principles","Endgame Principles","Famous Checkmate Patterns","Right Capture","Visualization","Chess Mazes","Thinking (Overlook)"
    ],
    months: [
      { name: "Month 1", topics: ["Advanced opening/middle/endgame principles", "Epaulette mate", "Swallows tail mate", "Dovetail mate", "Loll's mate", "Damiano's mate", "Mighty queen mate"] },
      { name: "Month 2", topics: ["Killbox mate", "Triangle mate", "Rail road mate", "Balestra mate", "Escalator mate", "Max Lange's mate", "Damiano's bishop mate"] },
      { name: "Month 3", topics: ["Smothered mate", "Bucking bronco mate", "Sneaky stallion mate", "Blind swine mate", "Back-rank mate", "Ladder mate", "Corridor mate"] },
      { name: "Month 4", topics: ["Greco's mate", "Morphy's mate", "Opera mate", "Pillsbury' mate", "Reti's mate", "Andersson's mate", "Anastasia's mate", "Arabian mate"] },
      { name: "Month 5", topics: ["Corner mate", "Hook mate", "Vukovic mate", "Boden's mate", "Double bishops mate", "Suffocation mate", "Minor piece mate", "Blackburn mate", "Collaboration mate"] },
      { name: "Month 6", topics: ["Bishop and Knight mate", "Double knights mate", "David & Goliath mate", "Two pawns mate", "Visualization exercise", "Chess Mazes", "Thinking"] }
    ]
  },
  {
    title: "Transitional",
    level: "Level 4",
    subtitle: "Bridging tactics with strategic positional planning.",
    image: "/rukh.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#7C3AED]", btn: "bg-[#8B5CF6]", btnShadow: "shadow-[0_6px_0_#6D28D9]", accent: "bg-[#8B5CF6]/10", border: "border-[#7C3AED]", halo: "from-[#7C3AED]/20"
    },
    points: [
      "Universal Opening Theories","Endgame Strategies","Positional Play","Thinking (ASP Method)","Tactics","Easy Combinations","Psychology","Play & Win"
    ],
    months: [
      { name: "Month 1", topics: ["Kings Indian setup", "London system", "QvsP - Shortcut and magic square", "Diagonal/Distant opposition", "Semi-stalemate", "Outside passed pawn", "Shouldering", "Invasion"] },
      { name: "Month 2", topics: ["Fixing a wing", "Knight check shadow and karpov distance", "Wrong bishop - Win/Draw", "Rook - Cutting of the king", "Positional Play - Good/bad bishop", "Strategy - bishop pair, opposite coloured bishops", "Pawn structure - isolated/doubled/backward", "Positional play - outpost"] },
      { name: "Month 3", topics: ["Strategy - Knight vs Bishop", "Open file, which rook", "Rook lift", "Two bishop checkmate process", "Tactics revision 1", "New Tactics - Windmill", "Indirect defense"] },
      { name: "Month 4", topics: ["Drawing - Insufficient material, Perpetual attack, Blockade", "Mating Net", "Simplification", "f2-f7 weakness", "Mate on the rook file", "7th rank", "Attack on the fianchetto", "Setup tactics", "Easy Combinations"] },
      { name: "Month 5", topics: ["Mini plans - pawn structure", "Mini plans - activating a piece", "Mini plans - exploting vulnerability", "Mini plans - opening the position", "Mini plans - outpost", "Mini plans - open file", "Mini plans - exchanging pieces", "Mini plans - penetration"] },
      { name: "Month 6", topics: ["Mini plans - prophylaxis", "Psychology - minimising damage", "ASP method", "Visulization", "MateInTwo puzzles", "Combinations", "Play and win/draw puzzles"] }
    ]
  },
  {
    title: "Intermediate",
    level: "Level 5",
    subtitle: "Refining middlegame strategy and complex evaluation.",
    image: "/queen.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#EC4899]", btn: "bg-[#F472B6]", btnShadow: "shadow-[0_6px_0_#BE185D]", accent: "bg-[#F472B6]/10", border: "border-[#F472B6]", halo: "from-[#F472B6]/20"
    },
    points: [
     "Easy Opening Theories","Opening Traps & Gambits","Intermediate Tactics","Endgame Strategies","Positional Play & Mini Plans","Middlegame Strategies","Evaluation & Planning","Famous GM Games"
    ],
    months: [
      { name: "Month 1", topics: ["Scotch, Italian, Caro-Kann, French theories", "Fried Liver, Traxler, Fishing pole traps", "Gambits: Blackburn, Elephant, Danish, Evan's, Scotch, Italian, Smith Morra, Volga"] },
      { name: "Month 2", topics: ["Mined squares", "Corresponding squares", "Triangulation", "Mini plans: opening center, reducing vulnerability, backward pawns", "Tactics revision 1 & 2"] },
      { name: "Month 3", topics: ["Simultaneous attack", "Eternal pin & Escape", "Theoretical draws", "Forced interception", "Reloader", "Demolition of pawn structure", "Invasion", "Collinear moves"] },
      { name: "Month 4", topics: ["Mini plans: Activating pieces, Outpost, Pawn structure, 7th rank, Penetration", "Technique", "Defend againt tactics", "Setup Tactics", "Checkmate patterns - N+B, R+B"] },
      { name: "Month 5", topics: ["Checkmate patterns - Q+N, Q+R, Q+P, Q+2P", "Mini plans - activating pieces", "Mini plans - pawn structure", "Mini plans - open file", "Mini plans - exploting vulnerability"] },
      { name: "Month 6", topics: ["Mini plans: outpost, rook lift, penetration, exchanging pieces, multi purpose moves, blockade, hook pawn", "Positional Play - Bishop pair, Weak pawns", "Play and Win/Draw"] }
    ]
  },
  {
    title: "Advanced",
    level: "Level 6",
    subtitle: "High-level technique and strategic patience training.",
    image: "/king.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#6366F1]", btn: "bg-[#6366F1]", btnShadow: "shadow-[0_6px_0_#4338CA]", accent: "bg-[#6366F1]/10", border: "border-[#6366F1]", halo: "from-[#6366F1]/20"
    },
    points: [
      "Named Endgame Positions","Advanced Tactics","Combinations","Famous Checkmate Patterns","Positional Play","Technique","Principle of 2 Weaknesses","Strategic Patience"
    ],
    months: [
      { name: "Month 1", topics: ["Lucena, Philidor, Kling/Horwitz positions", "Vancura, Distant checks, Centurini, Tarrasch", "Cochrane defense", "Principle of 2 weaknesses"] },
      { name: "Month 2", topics: ["Liquidation", "King hunt", "Domination", "Greek gift", "Sacrifices on g6, h6, h7, f7, f6", "Combinations"] },
      { name: "Month 3", topics: ["Epaulette mate", "Swallows tail mate", "Dovetail mate", "Loll's mate", "Damiano's mate", "Mighty queen mate", "Killbox, Triangle, Rail road mates"] },
      { name: "Month 4", topics: ["Balestra, Escalator mates", "Max Lange's mate", "Damiano's bishop mate", "Smothered mate", "Bucking bronco mate", "Sneaky stallion mate", "Blind swine mate"] },
      { name: "Month 5", topics: ["Back-rank, Ladder, Corridor mates", "Greco's, Morphy's, Opera mates", "Pillsbury, Anastasia, Arabian mates"] },
      { name: "Month 6", topics: ["Corner, Hook, Vukovic, Boden's mates", "Double bishops, Suffocation, Minor piece mates", "Blackburn, Collaboration mates", "Bishop/Knight, Double knights, David/Goliath mates", "Play and Win/Draw"] }
    ]
  },
  {
    title: "Expert",
    level: "Level 7",
    subtitle: "Deep calculation and professional psychological prep.",
    image: "/expert-pro.png",
    theme: {
    bg: "bg-[#FFFFFF]", text: "text-[#0891B2]", btn: "bg-[#22D3EE]", btnShadow: "shadow-[0_6px_0_#0E7490]", accent: "bg-[#22D3EE]/10", border: "border-[#0891B2]", halo: "from-[#22D3EE]/20"
  },
    points: [
      "Deep Calculation & Visualization","Dynamic vs Static Evaluation","Advanced Positional Play","Pawn Structure Mastery","Tactical Pattern Expansion","Endgame Expertise","Opening Depth Preparation","Psychological & Practical Skills"
    ],
    months: [
      { name: "Month 1", topics: ["Advanced Calculation: Candidate moves, Forcing variations, Multi-branch control", "Prophylactic calculation", "Blindfold visualization training"] },
      { name: "Month 2", topics: ["Evaluation: Imbalances (material vs initiative)", "Activity over structure", "Long-term compensation", "Exchange sacrifice evaluation", "Initiative vs material trade-offs"] },
      { name: "Month 3", topics: ["Positional Play: Prophylaxis (Nimzowitsch)", "Domination & restriction", "Color complex strategy", "Outpost creation", "Transformation of advantages"] },
      { name: "Month 4", topics: ["Pawn Structure: IQP, Hanging pawns, Carlsbad (minority attack), Hedgehog", "Pawn breaks timing", "Tactics: Defensive, Counter-attacking, Zwischenzug, Advanced sacrifices"] },
      { name: "Month 5", topics: ["Endgame: Advanced king activity, Conversion technique", "Psychology: Time pressure control, Playing worse positions, Opponent profiling, Tournament stamina"] },
      { name: "Month 6", topics: ["Opening Depth: Move-order subtleties, Sideline punishments, Novelty detection", "Openings: Sicilian Najdorf/Sveshnikov, Grünfeld, Ruy Lopez", "Game Analysis: Deep annotation, Engine-assisted vs human analysis, Error classification"] }
    ]
  },
  {
    title: "Master",
    level: "Level 8",
    subtitle: "Mastery of dynamic imbalances and elite preparation.",
    image: "/grandmaster.png",
    theme: {
    bg: "bg-[#FFFFFF]", text: "text-[#B45309]", btn: "bg-[#FBBF24]", btnShadow: "shadow-[0_6px_0_#B45309]", accent: "bg-[#FBBF24]/10", border: "border-[#B45309]", halo: "from-[#FBBF24]/20"
  },
    points: [
      "Advanced Thinking System","Dynamic Imbalance Mastery","Advanced Positional Play","Opening Preparation (Master Depth)","Advanced Middlegame Strategy","Psychological & Tournament Skills","Analysis & Improvement System","Professional Preparation Habits"
    ],
    months: [
      { name: "Month 1", topics: ["Deep candidate move selection", "Forcing variations discipline", "Multi-branch calculation (3-5 lines)", "Prophylactic calculation", "Blindfold training", "Time management"] },
      { name: "Month 2", topics: ["Material imbalance (exchange sac, piece vs pawns)", "Initiative vs material decisions", "Long-term compensation", "Transforming advantages", "Static vs dynamic comparison"] },
      { name: "Month 3", topics: ["Pawn structure engineering", "Minority attack mastery", "Good knight vs bad bishop", "Restriction strategy (Petrosian)", "Prophylaxis", "Key squares & color complexes"] },
      { name: "Month 4", topics: ["Professional repertoire building", "Understanding novelties", "Engine-assisted prep", "Move-order nuances", "Opening to middlegame transition", "Specific opponent prep"] },
      { name: "Month 5", topics: ["Exchange sacrifice strategy (Tal)", "Opposite-side castling attacks", "Positional exchange sacs (Kramnik)", "Handling space advantage", "Converting small advantages"] },
      { name: "Month 6", topics: ["Handling worse positions", "Playing for two results", "Risk management", "Must-win situations", "Energy management"] },
      { name: "Month 7", topics: ["Self-analysis first", "Identifying recurring mistakes", "Personal error database", "Studying master games (Karpov)", "Structured review method"] },
      { name: "Month 8", topics: ["Fortresses & defensive setups", "Tablebase-level precision", "Endgame psychology", "Domination motifs", "Long combinations (6+ moves)", "Counter-tactics"] },
      { name: "Month 9", topics: ["Opening file maintenance", "Database filtering", "Calculation vs Endgame training cycles", "Physical fitness", "Mental resilience training"] }
    ]
  }
];

export default function CourseSection() {
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);
  const [activeMonth, setActiveMonth] = useState(0);

  useEffect(() => {
    if (selectedCourse) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedCourse]);

  return (
    <section className="bg-[#F8FBFF] py-10 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="inline-flex items-center gap-2 bg-white border-2 border-slate-100 text-slate-600 px-4 py-2 rounded-full mb-6 shadow-sm">
            <Star size={16} className="text-[#F59E0B] fill-[#F59E0B]" />
            <span className="text-[10px] font-black uppercase tracking-widest">Our Learning Path</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-[1000] text-slate-900 leading-tight">
            Level Up Your <span className="text-[#2563EB]">Game</span>
          </h2>
          
          <p className="mt-4 text-slate-600 font-bold text-sm md:text-base max-w-3xl mx-auto leading-relaxed px-4">
            At PriyaRang, we don’t just teach chess. We teach <span className="text-[#2563EB] font-black">SkillMate™</span> — a structured life-skills curriculum through chess.
          </p>
        </div>

        {/* --- GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`flex flex-col bg-white rounded-[2rem] p-6 border-2 ${course.theme.border} transition-all relative group h-full overflow-hidden hover:shadow-2xl hover:-translate-y-1 duration-300`}
            >
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className={`${course.theme.btn} text-white text-[9px] font-black px-3 py-1 rounded-full uppercase`}>
                  {course.level}
                </div>
                <div className="flex items-center gap-1">
                   <Zap size={10} className={course.theme.text} fill="currentColor" />
                   <span className="text-[8px] font-black uppercase tracking-tighter text-slate-500">SkillMate™</span>
                </div>
              </div>

              <div className="h-32 flex items-center justify-center mb-4 relative z-10">
                <div className="relative w-32 h-32 group-hover:scale-110 transition-transform duration-500">
                  <Image src={course.image} alt={course.title} fill className="object-contain" />
                </div>
              </div>

              <h3 className="text-lg font-black text-slate-900 mb-4 h-12 flex items-center leading-tight relative z-10">
                {course.title}
              </h3>
              
              <ul className="space-y-2 mb-8 flex-grow relative z-10">
                {course.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <Check size={14} className={`${course.theme.text} mt-0.5 shrink-0`} />
                    <span className="text-slate-600 text-[12px] font-bold leading-tight">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-2 relative z-10">
                <button 
                  onClick={() => { setSelectedCourse(course); setActiveMonth(0); }}
                  className={`w-full py-4 ${course.theme.btn} text-white rounded-2xl font-black text-[11px] uppercase tracking-widest ${course.theme.btnShadow} active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2`}
                >
                  <BookOpen size={16} /> Explore Syllabus
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- SYLLABUS MODAL --- */}
        <AnimatePresence>
          {selectedCourse && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 bg-slate-900/95 backdrop-blur-md overflow-hidden">
              <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: 50 }}
                className="bg-white w-full h-full md:h-[90vh] max-w-6xl overflow-hidden flex flex-col md:rounded-[3rem] shadow-2xl relative"
              >
                {/* 1. COMPACT HEADER (Reduced to approx 1/4th of window) */}
                <div className="relative h-[140px] md:h-[160px] bg-[#1a2b4b] overflow-hidden shrink-0 flex items-center px-6 md:px-16">
                    {/* Background Visual */}
                    <div className="absolute top-0 right-55 h-full w-[30%] pointer-events-none hidden md:block">
                        <img 
                            src="/course.png" 
                            alt="" 
                            className="w-full h-full object-cover opacity-100"
                            style={{ clipPath: 'polygon(25% 0%, 100% 0%, 100% 100%, 0% 100%)' }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2b4b] via-[#1a2b4b]/50 to-transparent"></div>
                    </div>

                    <div className="relative z-10 text-white w-full">
                        <div className="flex items-center gap-2 mb-2">
                            <Trophy size={14} className="text-white opacity-80" />
                            <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest opacity-80">{selectedCourse.level} Roadmap</span>
                        </div>
                        
                        <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                            <div>
                                <h2 className="text-xl md:text-3xl font-black tracking-tight">{selectedCourse.title} Foundations</h2>
                                <p className="text-xs md:text-base font-medium opacity-90 mt-1">{selectedCourse.subtitle}</p>
                            </div>

                            {/* Badge moved to the right to save vertical space */}
                            <div className="md:ml-auto inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 w-fit">
                                <Zap size={12} className="text-blue-300" />
                                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-white">SkillMate™ Certified</span>
                            </div>
                        </div>
                    </div>

                    <button 
                        onClick={() => setSelectedCourse(null)}
                        className="absolute top-4 right-4 md:top-6 md:right-8 text-white/50 hover:text-white transition-colors z-30 p-2 hover:bg-white/10 rounded-full"
                    >
                        <X size={24} strokeWidth={3} />
                    </button>
                </div>

                {/* 2. BODY SECTION */}
                <div className="flex flex-col md:flex-row flex-grow overflow-hidden bg-[#FAFBFF]">
                    
                    {/* MOBILE NAVIGATION */}
                   {/* MOBILE NAVIGATION (MONTHS) */}
<div className="md:hidden flex overflow-x-auto bg-white border-b border-slate-100 px-4 py-4 gap-3 no-scrollbar shrink-0">
  {selectedCourse.months.map((month, mIdx) => (
    <button
      key={mIdx}
      onClick={() => setActiveMonth(mIdx)}
      className={`flex-shrink-0 px-5 py-2.5 rounded-full text-[10px] font-[1000] uppercase tracking-wider transition-all flex items-center justify-center leading-none ${
        activeMonth === mIdx 
        ? `${selectedCourse.theme.btn} text-white shadow-lg shadow-blue-200/50` 
        : "bg-slate-50 text-slate-400 border border-slate-100"
      }`}
    >
      {month.name}
    </button>
  ))}
</div>

                    {/* DESKTOP SIDEBAR */}
                    <div className="w-64 bg-white border-r border-slate-100 p-6 shrink-0 overflow-y-auto hidden md:block">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Level Progress</h4>
                        <div className="relative space-y-8">
                            <div className="absolute left-[11px] top-2 bottom-8 w-[1.5px] border-l-2 border-dashed border-slate-200" />
                            {selectedCourse.months.map((month, mIdx) => (
                                <button 
                                    key={mIdx}
                                    onClick={() => setActiveMonth(mIdx)}
                                    className="relative flex items-center gap-4 group w-full text-left"
                                >
                                    <div className={`w-6 h-6 rounded-full border-4 transition-all z-10 ${
                                        activeMonth === mIdx 
                                        ? `bg-white ${selectedCourse.theme.border}` 
                                        : mIdx < activeMonth ? 'bg-green-500 border-green-500' : 'bg-slate-100 border-slate-100'
                                    }`} />
                                    <span className={`text-sm font-black transition-colors ${activeMonth === mIdx ? 'text-slate-900' : 'text-slate-400'}`}>
                                        {month.name}
                                    </span>
                                    {activeMonth === mIdx && (
                                        <motion.div layoutId="modalSidebarTab" className={`absolute -right-6 w-1 h-6 rounded-l-full ${selectedCourse.theme.btn}`} />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* TOPICS AREA */}
                    <div className="flex-grow overflow-y-auto p-6 md:p-10">
                        <div className="flex items-center gap-3 mb-6 md:mb-8">
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                            <h3 className="text-lg md:text-xl font-black text-slate-800">
                                {selectedCourse.months[activeMonth].name} – Topics
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4 pb-16">
                            {selectedCourse.months[activeMonth].topics.map((topic, tIdx) => (
                                <motion.div 
                                    key={tIdx}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: tIdx * 0.02 }}
                                    className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group flex items-start gap-4"
                                >
                                    <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center p-2 shrink-0">
                                        <Image src={selectedCourse.image} alt="" width={30} height={30} className="object-contain opacity-40" />
                                    </div>
                                    <div className="flex flex-col">
                                        <h5 className="font-black text-slate-900 text-sm md:text-base leading-tight group-hover:text-blue-600 transition-colors">
                                            {topic}
                                        </h5>
                                        <div className="inline-flex items-center bg-[#f0f9f4] text-[#166534] px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest w-fit mt-1.5">
                                            Curriculum Module
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer Credits */}
                <div className="hidden md:block py-3 bg-white border-t border-slate-100 text-center shrink-0">
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">
                        Certified PriyaRang Academy Curriculum © 2026
                     </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}