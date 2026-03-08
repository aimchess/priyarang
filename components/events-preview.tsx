"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Trophy, BookOpen, ChevronRight, X, Star, Zap } from 'lucide-react';

// ... (courses data remains the same)
const courses = [
  {
    title: "Basic",
    level: "Level 1",
    image: "/pawn.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#2563EB]", btn: "bg-[#2563EB]", btnShadow: "shadow-[0_6px_0_#1E40AF]", accent: "bg-[#2563EB]/10", border: "hover:border-[#2563EB]"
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
    image: "/knight.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#D97706]", btn: "bg-[#F59E0B]", btnShadow: "shadow-[0_6px_0_#B45309]", accent: "bg-[#F59E0B]/10", border: "hover:border-[#F59E0B]"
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
    image: "/bishop.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#16A34A]", btn: "bg-[#10B981]", btnShadow: "shadow-[0_6px_0_#047857]", accent: "bg-[#10B981]/10", border: "hover:border-[#10B981]"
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
    image: "/rukh.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#7C3AED]", btn: "bg-[#8B5CF6]", btnShadow: "shadow-[0_6px_0_#6D28D9]", accent: "bg-[#8B5CF6]/10", border: "hover:border-[#7C3AED]"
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
    image: "/queen.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#EC4899]", btn: "bg-[#F472B6]", btnShadow: "shadow-[0_6px_0_#BE185D]", accent: "bg-[#F472B6]/10", border: "hover:border-[#F472B6]"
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
    image: "/king.png",
    theme: {
      bg: "bg-[#FFFFFF]", text: "text-[#6366F1]", btn: "bg-[#6366F1]", btnShadow: "shadow-[0_6px_0_#4338CA]", accent: "bg-[#6366F1]/10", border: "hover:border-[#6366F1]"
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
    image: "/expert-pro.png",
    theme: {
    bg: "bg-[#FFFFFF]",
    text: "text-[#0891B2]",
    btn: "bg-[#22D3EE]",
    btnShadow: "shadow-[0_6px_0_#0E7490]",
    accent: "bg-[#22D3EE]/10",
    border: "hover:border-[#0891B2]"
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
    image: "/grandmaster.png",
    theme: {
    bg: "bg-[#FFFFFF]",
    text: "text-[#B45309]",
    btn: "bg-[#FBBF24]",
    btnShadow: "shadow-[0_6px_0_#B45309]",
    accent: "bg-[#FBBF24]/10",
    border: "hover:border-[#D97706]"
  },
    points: [
      "Advanced Thinking System","Dynamic Imbalance Mastery","Advanced Positional Play","Opening Preparation (Master Depth)","Advanced Middlegame Strategy","Psychological & Tournament Skills","Analysis & Improvement System","Professional Preparation Habits"
    ],
    months: [
      { name: "Month 1 - Calculation", topics: ["Deep candidate move selection", "Forcing variations discipline", "Multi-branch calculation (3-5 lines)", "Prophylactic calculation", "Blindfold training", "Time management"] },
      { name: "Month 2 - Imbalance", topics: ["Material imbalance (exchange sac, piece vs pawns)", "Initiative vs material decisions", "Long-term compensation", "Transforming advantages", "Static vs dynamic comparison"] },
      { name: "Month 3 - Positional", topics: ["Pawn structure engineering", "Minority attack mastery", "Good knight vs bad bishop", "Restriction strategy (Petrosian)", "Prophylaxis", "Key squares & color complexes"] },
      { name: "Month 4 - Openings", topics: ["Professional repertoire building", "Understanding novelties", "Engine-assisted prep", "Move-order nuances", "Opening to middlegame transition", "Specific opponent prep"] },
      { name: "Month 5 - Middlegame", topics: ["Exchange sacrifice strategy (Tal)", "Opposite-side castling attacks", "Positional exchange sacs (Kramnik)", "Handling space advantage", "Converting small advantages"] },
      { name: "Month 6 - Psychology", topics: ["Handling worse positions", "Playing for two results", "Risk management", "Must-win situations", "Energy management"] },
      { name: "Month 7 - Analysis", topics: ["Self-analysis first", "Identifying recurring mistakes", "Personal error database", "Studying master games (Karpov)", "Structured review method"] },
      { name: "Month 8 - Technique", topics: ["Fortresses & defensive setups", "Tablebase-level precision", "Endgame psychology", "Domination motifs", "Long combinations (6+ moves)", "Counter-tactics"] },
      { name: "Month 9 - Professional", topics: ["Opening file maintenance", "Database filtering", "Calculation vs Endgame training cycles", "Physical fitness", "Mental resilience training"] }
    ]
  }
];

export default function CourseSection() {
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  return (
    <section className="bg-[#F8FBFF] py-12 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="inline-flex items-center gap-2 bg-white border-2 border-slate-100 text-slate-600 px-4 py-2 rounded-full mb-6 shadow-sm">
            <Star size={16} className="text-[#F59E0B] fill-[#F59E0B]" />
            <span className="text-[10px] font-black uppercase tracking-widest">Our Learning Path</span>
          </motion.div>
          
          <h2 className="text-2xl md:text-5xl font-[1000] text-slate-900 leading-tight">
            Level Up Your <span className="text-[#2563EB]">Game</span>
          </h2>
          
          <p className="mt-6 text-slate-600 font-bold text-base md:text-sm max-w-3xl mx-auto leading-relaxed">
            At PriyaRang, we don’t just teach chess. <br className="hidden md:block" /> 
            We teach <span className="text-[#2563EB] font-black">SkillMate™</span> — a structured life-skills curriculum through chess.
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
              className={`flex flex-col bg-white rounded-[2rem] p-6 border-b-[6px] border-slate-200 ${course.theme.border} transition-all relative group h-full overflow-hidden`}
            >
              {/* --- CHESSBOARD BACKGROUND LAYER --- */}
              <div 
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(45deg, #000 25%, transparent 25%), 
                    linear-gradient(-45deg, #000 25%, transparent 25%), 
                    linear-gradient(45deg, transparent 75%, #000 75%), 
                    linear-gradient(-45deg, transparent 75%, #000 75%)
                  `,
                  backgroundSize: '40px 40px',
                  backgroundPosition: '0 0, 0 20px, 20px -20px, -20px 0px'
                }}
              />

              {/* Level Badge + SkillMate Right Side */}
              <div className="flex items-center justify-between mb-6 relative z-10">
                <div className={`${course.theme.btn} text-white text-[9px] font-black px-3 py-1 rounded-full uppercase`}>
                  {course.level}
                </div>
                <div className="flex items-center gap-1 opacity-40 group-hover:opacity-100 transition-opacity">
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
                  onClick={() => setSelectedCourse(course)}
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
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-white rounded-[2.5rem] w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
              >
                {/* MODAL HEADER */}
                <div className={`p-6 md:p-8 ${selectedCourse.theme.btn} text-white flex justify-between items-start relative`}>
                   {/* Chessboard pattern also inside modal header for consistency */}
                  <div 
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                      backgroundImage: `linear-gradient(45deg, #000 25%, transparent 25%), linear-gradient(-45deg, #000 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #000 75%), linear-gradient(-45deg, transparent 75%, #000 75%)`,
                      backgroundSize: '30px 30px',
                      backgroundPosition: '0 0, 0 15px, 15px -15px, -15px 0px'
                    }}
                  />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-1">
                        <Trophy size={14} />
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-90">{selectedCourse.level} Full Roadmap</p>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black leading-tight">{selectedCourse.title}</h2>
                  </div>

                  <div className="flex flex-col items-end gap-4 relative z-10">
                    <button 
                      onClick={() => setSelectedCourse(null)} 
                      className="bg-white/20 p-2 rounded-xl hover:bg-white/40 transition-colors"
                    >
                      <X size={20} strokeWidth={3} />
                    </button>
                    <div className="bg-white/10 px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5">
                       <Zap size={12} className="fill-white" />
                       <p className="text-[9px] font-black uppercase tracking-widest">Powered by SkillMate™</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 overflow-y-auto bg-white">
                  <div className="space-y-10">
                    {selectedCourse.months.map((month, mIdx) => (
                      <div key={mIdx} className="relative pl-8 border-l-2 border-slate-100">
                        <div className={`absolute -left-[11px] top-0 w-5 h-5 rounded-full border-4 border-white ${selectedCourse.theme.btn}`} />
                        <h4 className={`font-black text-[13px] uppercase tracking-widest mb-4 ${selectedCourse.theme.text}`}>{month.name}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {month.topics.map((topic, tIdx) => (
                            <div key={tIdx} className="flex items-start gap-2 text-slate-700 text-[13px] font-bold bg-slate-50 p-3 rounded-xl border border-slate-50">
                              <ChevronRight size={14} className={`${selectedCourse.theme.text} mt-0.5 shrink-0`} />
                              {topic}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}