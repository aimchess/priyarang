"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, User, Calendar, ArrowRight, Mail, CheckCircle2 } from "lucide-react";
import JournalBanner from "@/components/ui/blogBanner";

// --- UPDATED DATA WITH SLUGS ---
export const BLOG_POSTS = [
  {
    id: 1,
    slug: "the-sicilian-defense-modern-masterclass",
    category: "Strategy",
    title: "The Sicilian Defense: A Modern Masterclass",
    desc: "Why the Sicilian remains the most popular response to 1.e4 and how you can master its complexities.",
    date: "Feb 12, 2024",
    author: "Anish PV",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=800",
  },
  {
    id: 2,
    slug: "why-chess-is-secret-to-focus-kids",
    category: "Cognitive",
    title: "Why Chess is the Secret to Focus in Kids",
    desc: "Scientific insights into how the 64 squares help children build extreme concentration and patience.",
    date: "Feb 10, 2024",
    author: "Admin",
    image: "https://plus.unsplash.com/premium_photo-1672855191351-e26398f27e5f?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2hlc3MlMjBnYW1lfGVufDB8fDB8fHww",
  },
  {
    id: 3,
    slug: "tournament-nerves-staying-calm",
    category: "Mindset",
    title: "Tournament Nerves: Staying Calm Under Pressure",
    desc: "Elite psychological techniques to handle high-stakes games and avoid 'Chess Blindness'.",
    date: "Feb 08, 2024",
    author: "Anish PV",
    image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?q=80&w=800",
  },
  {
    id: 4,
    slug: "endgame-precision-converting-advantage",
    category: "Tactical",
    title: "Endgame Precision: Converting the Advantage",
    desc: "Don't let a winning position slip. Learn the essential pawn endings every master must know.",
    date: "Feb 05, 2024",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?q=80&w=800",
  },
  {
    id: 5,
    slug: "online-vs-offline-digital-evolution",
    category: "Training",
    title: "Online vs Offline: The Digital Evolution",
    desc: "How engine analysis and global platforms are creating the youngest Grandmasters in history.",
    date: "Feb 01, 2024",
    author: "Anish PV",
    image: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?q=80&w=800",
  },
  {
    id: 6,
    slug: "chess-and-math-invisible-connection",
    category: "Education",
    title: "Chess and Math: The Invisible Connection",
    desc: "Exploring the geometry of the board and how spatial reasoning helps with advanced mathematics.",
    date: "Jan 28, 2024",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800",
  }
];

export default function BlogPage() {
   const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    // We don't preventDefault() because we want the form to submit to the iframe
    setSubmitted(true)
    setEmail("")
  }
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory = filter === "All" || post.category === filter;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white font-sans selection:bg-[#F59E0B] selection:text-white overflow-hidden py-14">
      <JournalBanner/>

      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
          
          {/* Filters */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 mb-12 md:mb-16 border-b border-slate-100 pb-8 md:pb-10">
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {["All", "Strategy", "Cognitive", "Mindset", "Tactical"].map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[10px] md:text-[11px] font-[900] uppercase tracking-widest transition-all ${
                    filter === cat ? 'bg-[#2563EB] text-white shadow-lg' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-80">
              <input 
                type="text" 
                placeholder="Search insights..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-3 md:py-3.5 bg-slate-50 rounded-xl md:rounded-2xl font-bold text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 transition-all border border-slate-100" 
              />
              <Search className="absolute right-5 md:right-6 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 md:w-5 md:h-5" />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post) => (
                <motion.article layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} key={post.id} whileHover={{ y: -8 }} className="flex flex-col h-full group">
                  
                  {/* LINK USES SLUG NOW */}
                  <Link href={`/blog/${post.slug}`} className="flex flex-col h-full cursor-pointer">
                    <div className="relative aspect-[16/10] w-full rounded-[1.5rem] md:rounded-[2rem] overflow-hidden mb-5 md:mb-6 shadow-xl shadow-slate-200">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 md:px-4 py-1.5 rounded-full text-[8px] md:text-[9px] font-[1000] uppercase tracking-widest text-[#1A1A1A]">
                        {post.category}
                      </div>
                    </div>

                    <div className="space-y-3 md:space-y-4 flex-1 px-1">
                      <div className="flex items-center gap-3 md:gap-4 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <span className="flex items-center gap-1.5"><Calendar className="text-[#F59E0B] w-3 h-3" /> {post.date}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="flex items-center gap-1.5"><User className="text-[#2563EB] w-3 h-3" /> {post.author}</span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-[900] text-[#1A1A1A] uppercase tracking-tighter leading-tight group-hover:text-[#2563EB] transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-xs md:text-sm font-bold text-slate-500 leading-snug line-clamp-2">{post.desc}</p>
                      
                      <div className="pt-2 md:pt-4">
                        <span className="flex items-center gap-2 text-[10px] md:text-xs font-[1000] uppercase tracking-widest text-[#1A1A1A] group-hover:text-[#F59E0B] transition-all">
                          Read Full Article <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
      <section className="pb-16 md:pb-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="bg-[#1A1A1A] rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
          
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2563EB]/10 rounded-full blur-[100px]" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#F59E0B] rounded-xl flex items-center justify-center mb-6 shadow-xl rotate-3">
              <Mail className="text-black w-6 h-6 md:w-8 md:h-8" />
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-6xl font-[1000] text-white uppercase italic mb-4 tracking-tighter">
              Join the <span className="text-[#F59E0B]">Master</span> List.
            </h2>

            {!submitted ? (
              <>
                <p className="text-slate-400 font-bold text-xs md:text-lg mb-8 max-w-md">
                  Get grandmaster tactical puzzles delivered to your inbox weekly.
                </p>

                {/* REAL HTML FORM targeting the hidden iframe */}
                <form
                  action="https://0cedd0ed.sibforms.com/serve/MUIFAIjQR-hUG9bBkHwtPhuAurUx6rH1fQlEEmx6gShanuJg_2kZUPVOYI2V7B24rHaltGtKNIfxeSHgwAsJIQUq8BngHtLUCU1MOg1rfFWG8-lSsj-B4bxw62eVteYfi64AC8MVy3rBgTEZrzKQnLfV1w9cNJIEchacYeU9cp8J1dZQd97yofIf28D0mihnbTHBg0lzJ38tI1PpOw=="
                  method="POST"
                  target="hidden_iframe"
                  onSubmit={handleSubmit}
                  className="w-full max-w-lg flex flex-col sm:flex-row gap-3 md:gap-4"
                >
                  <input
                    type="email"
                    name="EMAIL" // Critical: Must match Brevo field name
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ENTER YOUR EMAIL"
                    className="flex-1 bg-white/5 border-2 border-white/10 px-6 py-3.5 md:py-4 rounded-xl text-white outline-none focus:border-[#2563EB]/50 transition-all font-bold"
                  />
                  <button
                    type="submit"
                    className="bg-[#2563EB] text-white px-8 py-3.5 md:py-4 rounded-xl font-black uppercase text-xs tracking-widest hover:bg-[#F59E0B] transition-all"
                  >
                    Subscribe
                  </button>
                </form>
              </>
            ) : (
              <div className="py-4 animate-in fade-in zoom-in duration-500">
                <div className="flex items-center gap-3 text-[#F59E0B] bg-white/5 px-6 py-4 rounded-2xl border border-white/10">
                   <CheckCircle2 className="w-6 h-6" />
                   <span className="font-black text-sm md:text-lg uppercase tracking-widest">Welcome to the inner circle!</span>
                </div>
              </div>
            )}

            {/* THE SECRET SAUCE: A hidden iframe */}
            <iframe 
              name="hidden_iframe" 
              id="hidden_iframe" 
              style={{ display: 'none' }} 
            />

          </div>
        </div>
      </div>
    </section>
    </div>
  );
}