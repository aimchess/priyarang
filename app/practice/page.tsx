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
  Phone,
  KeyRound,
  AlertCircle,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA ---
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

  // --- LOCK SCREEN UI ---
  if (!isAuthenticated) {
    return (
      <div className="pt-25 min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden"
        >
          <div className="bg-blue-600 p-8 sm:p-10 text-center text-white relative">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-md rounded-2xl sm:rounded-3xl mb-4 sm:mb-6">
              <Lock size={32} className="text-white sm:hidden" />
              <Lock size={40} className="text-white hidden sm:block" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-[900] tracking-tight uppercase">Private Access</h2>
            <p className="text-blue-100 text-xs sm:text-sm mt-2 font-medium opacity-90">PriyaRang Chess Academy Portal</p>
          </div>

          <form onSubmit={handleLogin} className="p-6 sm:p-10 space-y-5 sm:space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Monthly Passcode</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Passcode"
                  className={`w-full pl-11 pr-4 py-3 sm:py-4 bg-slate-50 border-2 ${error ? 'border-red-500' : 'border-slate-100'} rounded-xl sm:rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 transition-all font-bold tracking-widest text-sm sm:text-base`}
                />
              </div>
              {error && (
                <p className="text-red-500 text-[11px] font-bold flex items-center gap-1 mt-2">
                  <AlertCircle size={14} /> Incorrect password.
                </p>
              )}
            </div>

            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg active:scale-[0.98] text-sm sm:text-base"
            >
              Unlock Training
            </button>

            <p className="text-slate-400 text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-center leading-relaxed">
              Confidential Document<br/>Sharing strictly prohibited
            </p>
          </form>
        </motion.div>
      </div>
    );
  }

  // --- AUTHENTICATED PORTAL UI ---
  return (
    <div className="pt-25 min-h-screen bg-[#F8FAFC]">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center justify-between w-full md:w-auto gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 flex-shrink-0">
                <Trophy size={20} className="sm:hidden" />
                <Trophy size={24} className="hidden sm:block" />
              </div>
              <div>
                <h1 className="text-base sm:text-xl font-black text-slate-900 tracking-tight uppercase leading-none">PriyaRang</h1>
                <p className="text-[9px] sm:text-[10px] font-bold text-green-600 uppercase tracking-widest mt-1">Authorized</p>
              </div>
            </div>
            
            {/* Mobile Logout Icon */}
            <button 
                onClick={() => { localStorage.removeItem('pr_auth'); window.location.reload(); }}
                className="md:hidden p-2 text-slate-400 hover:text-red-500 transition-colors"
            >
                <LogOut size={20} />
            </button>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-6 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
              <input 
                type="text" 
                placeholder="Find module..." 
                className="w-full pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
                onClick={() => { localStorage.removeItem('pr_auth'); window.location.reload(); }}
                className="hidden md:block text-xs font-black text-slate-400 hover:text-red-500 uppercase tracking-widest transition-colors"
            >
                Lock Portal
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="mb-10 sm:mb-16 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-2xl sm:text-4xl md:text-5xl font-[900] text-slate-900 mb-3 tracking-tight"
          >
            Practice Makes <span className="italic font-serif text-amber-500">Perfect.</span>
          </motion.h2>
          <p className="text-slate-500 max-w-2xl text-sm sm:text-lg font-medium leading-relaxed">
            Welcome back, Champion. Select a module below to begin your training sessions.
          </p>
        </div>

        <div className="space-y-12 sm:space-y-16">
          {practiceData.map((section, sIdx) => (
            <section key={sIdx}>
              <div className="flex items-center gap-3 mb-6 sm:mb-8">
                <div className="p-1.5 sm:p-2 bg-white rounded-lg shadow-sm border border-slate-100 flex-shrink-0">
                  {section.icon}
                </div>
                <h3 className="text-sm sm:text-xl font-extrabold text-slate-800 uppercase tracking-wider truncate">
                  {section.category}
                </h3>
                <div className="flex-grow h-[1px] bg-slate-200 ml-2"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {section.items
                  .filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((item, iIdx) => (
                  <motion.a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className="group bg-white p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all flex justify-between items-center"
                  >
                    <div className="space-y-1 overflow-hidden">
                      <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-1.5 py-0.5 rounded">M{item.id}</span>
                      <h4 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors text-sm sm:text-base truncate pr-2">
                        {item.title}
                      </h4>
                    </div>
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all flex-shrink-0">
                      <ChevronRight size={16} />
                    </div>
                  </motion.a>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="mt-20 border-t bg-slate-900 text-white py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-6">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2 mb-2">
              <Lock size={12} className="text-amber-500" />
              <p className="text-amber-500 text-[10px] font-black uppercase tracking-[0.2em]">Confidential Portal</p>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm">Mob: +91 - 9900514272</p>
          </div>
          <p className="text-slate-600 text-[9px] uppercase font-bold tracking-[0.3em]">
            PriyaRang Chess Academy © 2026
          </p>
        </div>
      </footer>
    </div>
  );
}