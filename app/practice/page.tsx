"use client";

import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Lock, 
  Search, 
  ChevronRight, 
  ShieldCheck, 
  Target, 
  Crown,
  Sword,
  CheckCircle2,
  LogOut,
  Gamepad2,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ... (practiceData remains the same)
const practiceData = [
    {
      category: "The Foundations",
      icon: <Target className="text-blue-600" size={20} />,
      items: [
        { id: "0", title: "Coordinates", url: "https://lichess.org/training/coordinate" },
        { id: "1", title: "Training: Capture", url: "https://lichess.org/study/QXlQqs8z" },
        { id: "2", title: "Training: Best Capture", url: "https://lichess.org/study/MoKgXldi" },
        { id: "3", title: "Attack", url: "https://lichess.org/study/s65KN2DV/AkEhLKi0" },
      ]
    },
    {
      category: "Piece Safety",
      icon: <ShieldCheck className="text-amber-500" size={20} />,
      items: [
        { id: "4", title: "Training: Hanging Piece", url: "https://lichess.org/study/Pj6NDNsq" },
        { id: "5", title: "Training: Escape Dungeon", url: "https://lichess.org/study/Pj6NDNsq" },
        { id: "6", title: "Training: Right Capture", url: "https://lichess.org/study/nT899GZv" },
        { id: "7", title: "Attack: Unprotected Piece", url: "https://lichess.org/study/zVzuaaRt" },
        { id: "8", title: "Profitable Exchange", url: "https://lichess.org/study/RoVG07og" },
        { id: "9", title: "Training: Defending", url: "https://lichess.org/study/gJEFSjLF" },
      ]
    },
    {
      category: "Check & Checkmate",
      icon: <Crown className="text-blue-600" size={20} />,
      items: [
        { id: "12", title: "Training: Give Check", url: "https://lichess.org/study/BWAlimrX" },
        { id: "13", title: "Get Out of Check", url: "https://lichess.org/study/q1he9IJq" },
        { id: "14", title: "Checkmate in 1 Move", url: "https://lichess.org/study/UPAsQM5c/x4mWQmQq" },
        { id: "15", title: "Queen Mate (Simon Says)", url: "https://lichess.org/study/k9zdzjbp" },
        { id: "16", title: "Ladder Mate", url: "https://lichess.org/study/J3BHHBEk" },
        { id: "17", title: "Railroad Mate", url: "https://lichess.org/study/zwEbamY9" },
      ]
    },
    {
      category: "Tactical Patterns",
      icon: <Sword className="text-amber-500" size={20} />,
      items: [
        { id: "18", title: "Double Attack", url: "https://lichess.org/study/cQLRQvGk" },
        { id: "19", title: "Fork", url: "https://lichess.org/study/oPOAjEhU" },
        { id: "20", title: "Pin", url: "https://lichess.org/study/DwyvKa4x" },
        { id: "21", title: "Skewer", url: "https://lichess.org/study/7blFUjMM" },
        { id: "22", title: "Discovered Attack", url: "https://lichess.org/study/2oguxezY" },
        { id: "23", title: "Discovered Check", url: "https://lichess.org/study/kRJOLuwS" },
        { id: "24", title: "Double Check", url: "https://lichess.org/study/n7AHdzRi" },
      ]
    },
    {
      category: "Advanced Techniques",
      icon: <Trophy className="text-blue-600" size={20} />,
      items: [
        { id: "25", title: "Remove the Guard", url: "https://lichess.org/study/WLEuhX2g" },
        { id: "26", title: "Deflection", url: "https://lichess.org/study/IEQ1yY9S" },
        { id: "27", title: "Trapping", url: "https://lichess.org/study/Qu0Fdbc4" },
        { id: "28", title: "CCT - Best Move", url: "https://lichess.org/study/SxamK8tf" },
        { id: "29", title: "Tactics: Stalemate", url: "https://lichess.org/study/7QPTiMpa/bWpMfPOt" },
        { id: "30", title: "Tactics: Perpetual Check", url: "https://lichess.org/study/jOsMvS68/zHxSLTyY" },
      ]
    },
    {
      category: "Endgame Mastery",
      icon: <CheckCircle2 className="text-amber-500" size={20} />,
      items: [
        { id: "33", title: "Castling", url: "https://lichess.org/training/castling" },
        { id: "34", title: "En Passant", url: "https://lichess.org/training/enPassant" },
        { id: "37", title: "Square of the Pawn", url: "https://lichess.org/study/veVFXdZq" },
        { id: "38", title: "Opposition", url: "https://lichess.org/practice/pawn-endgames/opposition/A4ujYOer" },
        { id: "39", title: "Key Squares", url: "https://lichess.org/practice/pawn-endgames/key-squares/xebrDvFe" },
        { id: "40", title: "Box Mate (Rook)", url: "https://lichess.org/study/v37t459E" },
      ]
    }
  ];

export default function PracticePortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const getRequiredPassword = () => {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    return `PR${month}${year}`;
  };

  useEffect(() => {
    const savedAuth = localStorage.getItem('pr_auth');
    if (savedAuth === getRequiredPassword()) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === getRequiredPassword()) {
      setIsAuthenticated(true);
      localStorage.setItem('pr_auth', getRequiredPassword());
      setError(false);
    } else {
      setError(true);
    }
  };

  if (!isAuthenticated) {
    return (
        <div className="pt-25 min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden"
          >
            <div className="bg-blue-600 p-8 text-center text-white">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl mb-4">
                <Lock size={32} className="text-white" />
              </div>
              <h2 className="text-2xl font-[900] uppercase tracking-tight">Private Access</h2>
            </div>
            <form onSubmit={handleLogin} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Passcode</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••"
                  className="w-full px-6 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-600 outline-none font-bold text-center tracking-[0.5em]"
                />
                {error && <p className="text-red-500 text-[10px] font-bold uppercase text-center mt-2">Invalid Passcode</p>}
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-600 transition-all">Unlock</button>
            </form>
          </motion.div>
        </div>
    );
  }

  return (
    <div className="pt-25 md:pt-35 min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center justify-between w-full md:w-auto">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                <Trophy size={22} />
              </div>
              <div>
                <h1 className="text-xl font-black text-slate-900 uppercase leading-none">PriyaRang</h1>
                <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest mt-1">Authorized</p>
              </div>
            </div>
            <button onClick={() => { localStorage.removeItem('pr_auth'); window.location.reload(); }} className="md:hidden p-2 text-slate-400"><LogOut size={20} /></button>
          </div>
          
          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search modules..." 
              className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border-none rounded-full text-sm font-medium focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* LEFT SIDE: Text Content */}
            <div className="lg:col-span-7 mb-16 text-center md:text-left">
                <h2 className="text-3xl md:text-5xl font-[900] text-slate-900 mb-4 tracking-tight leading-tight">
                    Practice Makes <br/>
                    <span className="text-blue-600 italic">Perfect.</span>
                </h2>
                <p className="text-slate-500 text-lg font-medium max-w-lg">Select a training module to begin your session or solve today's challenge.</p>
                
                {/* Visual indicator for Puzzle on Mobile */}
                <div className="mt-8 lg:hidden bg-blue-50 p-4 rounded-2xl border-2 border-dashed border-blue-200 inline-flex items-center gap-2">
                    <Sparkles className="text-blue-600" size={18} />
                    <p className="text-[10px] font-black uppercase text-blue-600">Solve Today's Puzzle Below</p>
                </div>
            </div>

            {/* RIGHT SIDE: PUZZLE OF THE DAY */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-[400px] bg-white p-4 rounded-[2.5rem] shadow-2xl border-b-[8px] border-r-[4px] border-slate-200 relative group"
                >
                    <div className="absolute -top-4 -right-2 bg-amber-500 text-white px-4 py-2 rounded-xl shadow-lg rotate-6 flex items-center gap-2 z-10">
                        <Gamepad2 size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest whitespace-nowrap">Daily Challenge</span>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-slate-50 border border-slate-100">
                        <iframe 
                            src="https://lichess.org/training/frame?theme=auto&bg=auto"
                            width="100%" 
                            height="450" 
                            frameBorder="0"
                            className="block"
                        ></iframe>
                    </div>

                    <p className="mt-4 text-center text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
                        Powered by Lichess.org
                    </p>
                </motion.div>
            </div>
        </div>

        {/* Training Modules Grid */}
        <div className="space-y-16 mt-20">
          {practiceData.map((section, sIdx) => (
            <section key={sIdx}>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100">{section.icon}</div>
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-widest">{section.category}</h3>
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
                        <div className="px-2 py-0.5 bg-[#F0F7FF] rounded-md mb-1.5">
                            <span className="text-[10px] font-black text-[#2563EB] tracking-tighter uppercase">
                                M{item.id}
                            </span>
                        </div>
                        <h4 className="text-xl md:text-2xl font-[800] text-[#1E293B] tracking-tight group-hover:text-blue-600 transition-colors">
                            {item.title}
                        </h4>
                    </div>

                    <div className="shrink-0 w-12 h-12 rounded-full bg-[#F8FAFC] flex items-center justify-center text-[#64748B] group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
                        <ChevronRight size={22} strokeWidth={2.5} />
                    </div>

                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/0 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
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