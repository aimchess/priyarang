"use client";

import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Search, 
  ChevronRight, 
  ShieldCheck, 
  Target, 
  Crown, 
  Sword, 
  CheckCircle2, 
  LogOut, 
  Sparkles,
  KeyRound,
  GraduationCap
} from 'lucide-react';
import { motion } from 'framer-motion';
import Image from "next/image";

const trainingData = [
  {
    category: "The Foundations",
    icon: <Target className="text-blue-600" size={20} />,
    items: [
      { id: "1", title: "Coordinates", url: "https://lichess.org/training/coordinate" },
      { id: "2", title: "Rook", url: "https://lichess.org/learn#/1" },
      { id: "3", title: "Bishop", url: "https://lichess.org/learn#/2" },
      { id: "4", title: "Queen", url: "https://lichess.org/learn#/3" },
      { id: "5", title: "King", url: "https://lichess.org/learn#/4" },
      { id: "6", title: "Knight", url: "https://lichess.org/learn#/5" },
      { id: "7", title: "Pawn", url: "https://lichess.org/learn#/6" },
      { id: "8", title: "Capture", url: "https://lichess.org/study/QXlQqs8z" },
      { id: "9", title: "Safe Move", url: "https://lichess.org/study/wR3Lpc1R" },
      { id: "10", title: "Training: Best Capture", url: "https://lichess.org/study/MoKgXldi" },
      { id: "11", title: "Attack", url: "https://lichess.org/study/s65KN2DV/AkEhLKi0" },
      { id: "12", title: "Stop the Pawn", url: "https://lichess.org/study/dfrkDdQp" },
    ]
  },
  {
    category: "Piece Safety",
    icon: <ShieldCheck className="text-amber-500" size={20} />,
    items: [
      { id: "13", title: "Hanging Piece", url: "https://lichess.org/study/Pj6NDNsq" },
      { id: "14", title: "Escape Dungeon", url: "https://lichess.org/study/H5euoJEC" },
      { id: "15", title: "Right Capture", url: "https://lichess.org/study/nT899GZv" },
      { id: "16", title: "Attack the Unprotected Piece", url: "https://lichess.org/study/zVzuaaRt" },
      { id: "17", title: "Piece Value", url: "https://lichess.org/learn#/17" },
      { id: "18", title: "Profitable Exchange", url: "https://lichess.org/study/RoVG07og" },
      { id: "19", title: "Defending", url: "https://lichess.org/study/gJEFSjLF" },
      { id: "20", title: "Trapping", url: "https://lichess.org/study/W8dxlHHP" },
      { id: "21", title: "Counting: Twofold Attack", url: "https://lichess.org/study/1bdmKpCz" },
    ]
  },
  {
    category: "Check & Checkmate",
    icon: <Crown className="text-blue-600" size={20} />,
    items: [
      { id: "22", title: "Give Check", url: "https://lichess.org/study/BWAlimrX" },
      { id: "23", title: "Get Out of Check", url: "https://lichess.org/study/q1he9IJq" },
      { id: "24", title: "Checkmate in 1 Move", url: "https://lichess.org/study/UPAsQM5c/x4mWQmQq" },
      { id: "25", title: "Stalemate", url: "https://lichess.org/learn#/16" },
      { id: "26", title: "Queen Mate (Simon Says)", url: "https://lichess.org/study/k9zdzjbp" },
      { id: "27", title: "Ladder Mate", url: "https://lichess.org/study/J3BHHBEk" },
      { id: "28", title: "Railroad Mate", url: "https://lichess.org/study/zwEbamY9" },
    ]
  },
  {
    category: "Tactical Patterns",
    icon: <Sword className="text-amber-500" size={20} />,
    items: [
      { id: "29", title: "Double Attack", url: "https://lichess.org/study/cQLRQvGk" },
      { id: "30", title: "Fork", url: "https://lichess.org/study/oPOAjEhU" },
      { id: "31", title: "Pin", url: "https://lichess.org/study/DwyvKa4x" },
      { id: "32", title: "Skewer", url: "https://lichess.org/study/7blFUjMM" },
      { id: "33", title: "Discovered Attack", url: "https://lichess.org/study/2oguxezY" },
      { id: "34", title: "Discovered Check", url: "https://lichess.org/study/kRJOLuwS" },
      { id: "35", title: "Double Check", url: "https://lichess.org/study/n7AHdzRi" },
    ]
  },
  {
    category: "Advanced Techniques",
    icon: <Trophy className="text-blue-600" size={20} />,
    items: [
      { id: "36", title: "Remove the Guard", url: "https://lichess.org/study/WLEuhX2g" },
      { id: "37", title: "Deflection", url: "https://lichess.org/study/IEQ1yY9S" },
      { id: "38", title: "Trapping", url: "https://lichess.org/study/Qu0Fdbc4" },
      { id: "39", title: "CCT - Best Move", url: "https://lichess.org/study/SxamK8tf" },
      { id: "40", title: "Tactics: Stalemate", url: "https://lichess.org/study/7QPTiMpa/bWpMfPOt" },
      { id: "41", title: "Tactics: Perpetual Check", url: "https://lichess.org/study/jOsMvS68/zHxSLTyY" },
      { id: "42", title: "Saving - ABCDEF", url: "https://lichess.org/study/U6PBOtww" },
      { id: "43", title: "Defend Mate - ABCD", url: "https://lichess.org/study/nSRZ0Ac6" },
      { id: "44", title: "Castling", url: "https://lichess.org/learn#/14" },
      { id: "45", title: "En Passant", url: "https://lichess.org/learn#/15" },
      { id: "46", title: "Board Setup", url: "https://lichess.org/learn#/13" },
      { id: "47", title: "Checkmate Patterns & Tactics", url: "https://lichess.org/practice" },
      { id: "48", title: "All Themes", url: "https://lichess.org/training/themes" },
    ]
  },
  {
    category: "Endgame Mastery",
    icon: <CheckCircle2 className="text-amber-500" size={20} />,
    items: [
      { id: "49", title: "Win Passed Pawns", url: "https://lichess.org/study/JSS8YNB0" },
      { id: "50", title: "Promotion", url: "https://lichess.org/training/promotion" },
      { id: "51", title: "Square of the Pawn", url: "https://lichess.org/study/veVFXdZq" },
      { id: "52", title: "Opposition", url: "https://lichess.org/practice/pawn-endgames/opposition/A4ujYOer" },
      { id: "53", title: "Key Squares", url: "https://lichess.org/practice/pawn-endgames/key-squares/xebrDvFe" },
      { id: "54", title: "Box Mate (Rook)", url: "https://lichess.org/study/v37t459E" },
    ]
  },
  {
    category: "Activities",
    icon: <CheckCircle2 className="text-amber-500" size={20} />,
    items: [
      { id: "55", title: "Memory", url: "https://lichess.org/study/zWsTQFXy" },
      { id: "56", title: "Guess the Piece", url: "https://lichess.org/study/eEWI05Sj" },
      { id: "57", title: "Board Terms", url: "https://lichess.org/study/0nmJMyoP" },
      { id: "58", title: "Lines", url: "https://lichess.org/study/irjkUgA6" },
      { id: "59", title: "Odd One", url: "https://lichess.org/study/rJyMmWJD" },
      { id: "60", title: "Board Setup", url: "https://lichess.org/study/JcWrTuEW" },
      { id: "61", title: "Hidden Piece", url: "https://lichess.org/study/61AvlFy2" },
      { id: "62", title: "Who is Ahead", url: "https://lichess.org/study/bQgwbmH2" },
      { id: "63", title: "Cooperation", url: "https://lichess.org/study/DfGXmhEl" },
      { id: "64", title: "Vision - Checks", url: "https://lichess.org/study/hTM0J9f9" },
      { id: "65", title: "Vision - Captures", url: "https://lichess.org/study/2PJoJqxA" },
      { id: "66", title: "Route Planner", url: "https://lichess.org/study/icGn5PmN" },
    ]
  }
];

export default function TrainersPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getRequiredPassword = () => {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `PRT${month}${year}`;
  };

  useEffect(() => {
    const savedAuth = localStorage.getItem('prt_auth');
    if (savedAuth === getRequiredPassword()) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === getRequiredPassword()) {
      setIsAuthenticated(true);
      localStorage.setItem('prt_auth', getRequiredPassword());
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F0F2F5] flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[420px] bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white overflow-hidden"
        >
          <div className="bg-slate-900 pt-38 pb-8 px-8 text-center relative">
            <div className="relative inline-flex items-center justify-center w-14 h-14 bg-amber-600 rounded-2xl mb-4 shadow-lg shadow-amber-500/30">
              <GraduationCap size={28} className="text-white" />
            </div>
            <h2 className="text-2xl font-[900] text-white uppercase tracking-tighter">Trainer Portal Login</h2>
            <p className="text-[10px] text-amber-400 font-black uppercase tracking-[0.3em] mt-1">PriyaRang Academy • Trainers</p>
          </div>

          <div className="p-8 space-y-8">
            <form onSubmit={handleLogin} className="space-y-4">
              <input 
                type="password" 
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(false); }}
                placeholder="ENTER TRAINER PASSCODE"
                className={`w-full px-6 py-4 bg-slate-50 border-2 rounded-2xl outline-none font-black text-center tracking-[0.3em] text-sm ${error ? 'border-red-200 bg-red-50 text-red-900' : 'border-slate-100 focus:border-amber-600'}`}
              />
              <button type="submit" className="w-full bg-amber-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-amber-700 transition-all">Unlock Portal</button>
            </form>

            <div className="pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={14} className="text-amber-600" />
                <span className="text-[11px] font-black uppercase tracking-widest text-slate-500">Daily Warm-up</span>
              </div>
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden border border-slate-200 bg-black shadow-inner">
                <iframe 
                  src="https://lichess.org/training/frame?theme=auto&bg=auto"
                  className="absolute inset-0 w-full h-full border-none"
                  title="Chess Puzzle"
                ></iframe>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-25 md:pt-35 min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-1">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center overflow-hidden">
                <Image
                  src="/logo.png"
                  alt="PriyaRang Logo"
                  width={38}
                  height={38}
                  className="object-contain"
                />
              </div>

              <div>
                <h1 className="text-xl font-black text-slate-900 uppercase leading-none">
                  PriyaRang
                </h1>
                <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mt-1">
                  Trainer Authorized
                </p>
              </div>
            </div>
            <button onClick={() => { localStorage.removeItem('prt_auth'); window.location.reload(); }} className="md:hidden p-2 text-slate-400"><LogOut size={20} /></button>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text" 
                placeholder="Search training modules..." 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-full text-sm font-medium focus:ring-2 focus:ring-amber-500"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              onClick={() => { localStorage.removeItem('prt_auth'); window.location.reload(); }} 
              className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full transition-all"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-[900] text-slate-900 mb-4 tracking-tight leading-tight">
            Trainers {" "}
            <span className="text-amber-600 italic">Curriculum.</span>
          </h2>
          <p className="text-slate-500 text-lg font-medium max-w-lg">Access complete training modules and teaching resources.</p>
        </div>

        {/* Training Modules Grid */}
        <div className="space-y-16">
          {trainingData.map((section, sIdx) => (
            <section key={sIdx}>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100">{section.icon}</div>
                
                {/* CATEGORY NAME - DARK SLATE COLOR */}
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-widest">
                  {section.category}
                </h3>
                
                <div className="flex-grow h-[1px] bg-slate-200"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.items
                  .filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((item) => (
                  <motion.a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex items-center justify-between overflow-hidden"
                  >
                    <div className="flex flex-col items-start gap-1">
                      <div className="px-2 py-0.5 bg-amber-50 rounded-md mb-1.5">
                        <span className="text-[10px] font-black text-amber-600 tracking-tighter uppercase">
                          M{item.id}
                        </span>
                      </div>
                      
                      <h4 className="text-xl md:text-2xl font-[800] text-amber-600 tracking-tight group-hover:text-slate-900 transition-colors duration-300">
                        {item.title}
                      </h4>
                    </div>

                    <div className="shrink-0 w-12 h-12 rounded-full bg-[#F8FAFC] flex items-center justify-center text-[#64748B] group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 shadow-sm">
                      <ChevronRight size={22} strokeWidth={2.5} />
                    </div>
                  </motion.a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="mt-20 border-t bg-slate-900 py-12 text-center">
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em]">PriyaRang Chess Academy © 2026</p>
      </footer>
    </div>
  );
}

