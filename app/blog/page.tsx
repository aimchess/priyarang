"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, User, Calendar, ArrowRight, Mail, CheckCircle2 } from "lucide-react";
import JournalBanner from "@/components/ui/blogBanner";

// --- FULL MERGED DATA (13 POSTS) ---
export const BLOG_POSTS = [
  {
    id: 1,
    slug: "chess-and-life-skills",
    category: "Education",
    title: "Chess and Life Skills",
    desc: "How chess helps students develop critical thinking, patience, concentration, and decision-making skills that extend beyond the board.",
    date: "Mar 14, 2026",
    author: "Anish PV",
    image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=800",
    content: "Chess is more than just a game; it is a tool for life. It helps students develop critical thinking, patience, and concentration. By calculating moves and anticipating responses, children learn the value of decision-making and responsibility. These skills extend far beyond the 64 squares, aiding in academic performance and emotional intelligence."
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
    content: "Scientific research shows that chess activates both sides of the brain. For children, the need to visualize future positions and remember patterns creates a unique environment for cognitive growth. Regular play has been linked to improved problem-solving skills and a significantly higher attention span in school environments."
  },
  {
    id: 3,
    slug: "tournament-nerves-staying-calm",
    category: "Mindset",
    title: "Tournament Nerves: Staying Calm",
    desc: "Elite psychological techniques to handle high-stakes games and avoid 'Chess Blindness'.",
    date: "Feb 08, 2024",
    author: "Anish PV",
    image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?q=80&w=800",
    content: "Playing in a tournament is as much a test of character as it is of skill. Managing adrenaline and maintaining focus during a 4-hour game requires specific mental routines. We explore breathing techniques, physical posture, and the importance of 'resetting' your mind after a mistake to stay competitive until the final handshake."
  },
  {
    id: 4,
    slug: "endgame-precision-converting-advantage",
    category: "Tactical",
    title: "Endgame Precision",
    desc: "Don't let a winning position slip. Learn the essential pawn endings every master must know.",
    date: "Feb 05, 2024",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?q=80&w=800",
    content: "Many games are won in the opening but lost in the endgame. Understanding the 'Rule of the Square,' opposition, and key pawn structures is vital. This guide breaks down how to convert a small material advantage into a clinical win using classic endgame theory."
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
    content: "The landscape of chess has changed. While physical boards remain the soul of the game, digital tools like Stockfish and global servers allow players to gain years of experience in months. We look at how to balance screen time with 'over-the-board' practice for the best results."
  },
  {
    id: 6,
    slug: "chess-and-math-invisible-connection",
    category: "Education",
    title: "Chess and Math",
    desc: "Exploring the geometry of the board and how spatial reasoning helps with advanced mathematics.",
    date: "Jan 28, 2024",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=800",
    content: "There is a deep symmetry between chess and mathematics. From coordinate geometry to logical proofs, the thinking patterns used to solve a complex chess tactic are remarkably similar to solving algebraic equations. Learn how chess builds the spatial reasoning required for STEM subjects."
  },
  {
    id: 7,
    slug: "10-quick-chess-tips-for-beginners",
    category: "Training",
    title: "10 Quick Chess Tips for Beginners",
    desc: "Starting chess? Follow these 10 simple tips to improve faster and build a solid foundation.",
    date: "Mar 15, 2026",
    author: "Anish PV",
    image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?q=80&w=800",
    content: `Starting chess? Follow these simple tips to improve faster:
    1. Control the center (e4, d4, e5, d5)
    2. Develop knights and bishops early
    3. Don’t bring the queen out too soon
    4. Castle early to keep your king safe
    5. Think before every move
    6. Avoid leaving pieces unprotected
    7. Learn basic tactics (forks, pins, skewers)
    8. Don’t rush your moves
    9. Practice regularly (15–20 mins daily)
    10. Analyze your games
    
    Final Tip: Consistency is the key — small daily effort leads to big improvement.`
  },
  {
    id: 8,
    slug: "how-to-increase-chess-rating-quickly",
    category: "Mindset",
    title: "How to Increase Chess Rating Quickly",
    desc: "Want to boost your chess rating fast? Focus on smart practice, not just more games.",
    date: "Mar 16, 2026",
    author: "Admin",
    image: "https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?q=80&w=800",
    content: `Focus on smart practice, not just more games. 
    5 Quick Tips:
    1. Play Fewer, Better Games: Choose rapid games and think deeply instead of rushing blitz.
    2. Analyze Every Loss: Find where you went wrong—this is the fastest way to improve.
    3. Master Basic Tactics: Practice puzzles daily (forks, pins, skewers).
    4. Follow Opening Principles: Control center, develop pieces, and keep king safe.
    5. Avoid Blunders: Before every move, ask: “What is my opponent threatening?”
    
    Simple Plan: 2–3 quality games daily, 15 mins puzzles, 1 game analysis.`
  },
  {
    id: 9,
    slug: "how-to-avoid-blunders-in-chess",
    category: "Tactical",
    title: "How to Avoid Blunders in Chess",
    desc: "Blunders can cost you games instantly—but most of them are preventable with the right habits.",
    date: "Mar 17, 2026",
    author: "Anish PV",
    image: "/blunder.webp",
    content: `Why Blunders Happen: Moving too fast, missing threats, poor calculation, or lack of focus.
    
    Ways to Avoid Blunders:
    1. Always Check Opponent Moves: Ask: “What can my opponent do next?”
    2. Use a Blunder Check Routine: Before every move ask: Is my piece hanging? Can I get checkmated? Am I losing material?
    3. Slow Down: Speed causes mistakes.
    4. Improve Pattern Recognition: Solve puzzles daily to spot tactics quickly.
    5. Analyze Your Games: Review losses to avoid repeating mistakes.
    
    Final Tip: Blunders are about attention. Stay alert, think twice.`
  },
  {
    id: 10,
    slug: "best-online-chess-classes-for-kids-guide",
    category: "Education",
    title: "Best Online Chess Classes for Kids: A Complete Guide",
    desc: "Choosing the right chess class can shape your child’s thinking, focus, and confidence.",
    date: "Mar 18, 2026",
    author: "Admin",
    image: "/kids.jpeg",
    content: `At PriyaRang Chess Academy, we use our specially designed SkillMate™ Curriculum:
    Level 1 – Foundations: Piece movement, rules, basic checkmates.
    Level 2 – Tactical Basics: Simple tactics like forks, pins, skewers.
    Level 3 – Opening Principles: Control center, development, king safety.
    Level 4 – Pattern Recognition: Common tactical patterns and combinations.
    Level 5 – Middlegame Planning: Attacking ideas, piece coordination.
    Level 6 – Endgame Basics: King & pawn endings, basic techniques.
    Level 7 – Advanced Strategy: Positional play, pawn structures.
    Level 8 – Tournament Preparation: Game analysis, time management, competitive mindset.`
  },
  {
    id: 11,
    slug: "tournament-preparation-and-etiquette",
    category: "Training",
    title: "Tournament Preparation & Rules",
    desc: "Essential rules for tournament players, from touch-move to clock management.",
    date: "Mar 19, 2026",
    author: "Anish PV",
    image: "/tour.webp",
    content: `1. Play Touch move: Say "adjust" if accidentally moved a piece.
    2. Avoid illegal moves: Two illegal moves result in an automatic loss.
    3. Touch the king first for castling: Touching the rook first counts as a rook move only.
    4. Practice with FIDE approved boards and clocks: Use the same hand for both moving and pressing the clock.
    5. Don't rush or take too much time on simple moves.
    6. Offer/decline draws based on position.
    7. Play all games: Initial losses lead to easier opponents later.
    8. Hydrate and eat properly.
    9. Shake hands: A sign of respect.
    10. Call the arbiter for disputes or confusion about rules.`
  },
  {
    id: 12,
    slug: "stuck-in-chess-ratings-breaking-plateau",
    category: "Mindset",
    title: "Stuck in Chess Ratings?",
    desc: "Feeling stuck at the same rating? It’s normal—and fixable.",
    date: "Mar 19, 2026",
    author: "Admin",
    image: "/struck.webp",
    content: `Why it happens: Playing without analyzing, ignoring weak areas, repeating mistakes.
    How to improve:
    - Analyze losses to learn where you went wrong.
    - Fix one weakness at a time.
    - Play slower games – think better, not faster.
    - Practice puzzles daily – build pattern recognition.
    - Track mistakes – spot recurring issues.
    Simple plan: 3–4 games/week, Daily puzzles (15 mins), Analyze 1–2 games.`
  },
  {
    id: 13,
    slug: "classical-tournament-preparation-guide",
    category: "Training",
    title: "Classical Tournament Preparation",
    desc: "Focus on these key points for high-stakes classical chess preparation.",
    date: "Mar 20, 2026",
    author: "Anish PV",
    image: "/class.png",
    content: `Classical chess formula: Opening prep + Deep calculation + Endgame knowledge + Stamina.
    - Build Opening Prep: Prepare main variations and typical middlegame plans.
    - Deep Calculation: Train for 4–6 move variations and complex puzzles.
    - Endgame Mastery: Study Lucena and Philidor positions.
    - Play Long Games: Practice 60+10 or 90+30 time controls.
    - Improve Stamina: Classical rounds can last 3–4 hours; focus on sleep and hydration.
    - Analyze Deeply: Analyze yourself first, then check with an engine.
    - Prepare Against Opponents: Study their games for opening surprises.`
  },
  {
    id: 14,
    slug: "what-is-a-killer-move-in-chess",
    category: "Tactical",
    title: "What is a 'Killer Move' in Chess?",
    desc: "A powerful, unexpected move that creates a major advantage immediately—sometimes winning on the spot.",
    date: "Mar 21, 2026",
    author: "Anish PV",
    image: "/move.avif",
    content: `A “killer move” in chess is a powerful, often unexpected move that creates a major advantage immediately — sometimes even winning the game on the spot.

    What makes a move a “killer move”?
    A move is usually called a killer move when it:
    - Creates a strong threat (checkmate, winning material, etc.)
    - Is hard to see or surprising
    - Forces the opponent into a bad position or mistake
    - Changes the game’s outcome quickly

    Common types of killer moves:
    1. Tactical strike: A sudden combination (fork, pin, skewer). Example: Knight forks king and queen.
    2. Checkmate threat: A move that leads to unavoidable mate in a few moves.
    3. Sacrifice: Giving up material for a winning attack. Example: Sacrificing a queen to force checkmate.
    4. Defensive killer move: A quiet move that stops opponent’s attack and creates a counter-threat.`
  },
  {
    id: 15,
    slug: "time-management-rules-for-chess-students",
    category: "Training",
    title: "Time Management in Chess",
    desc: "Master the clock with these simple rules: learn when to think deep and when to play fast.",
    date: "Mar 22, 2026",
    author: "Admin",
    image: "/time.webp",
    content: `Mastering time management is crucial for every competitive player. Here is a simple rule for students:

    Think longer when:
    - The position is sharp
    - Material can change
    - Kings are unsafe
    - Pawn structure will change

    Play faster when:
    - The position is simple
    - The move is obvious
    - You are recapturing a piece
    - It is opening theory you already know well.`
  },
  {
  id: 16,
  slug: "online-chess-coaching-for-kids-worldwide",
  category: "Training",
  title: "Online Chess Coaching for Kids Worldwide",
  desc: "A smart way to turn screen time into productive learning while building critical thinking, focus, and confidence.",
  date: "Mar 26, 2026",
  author: "Anish PV",
  image: "/online-chess.jpg",
  content: `Online chess coaching for kids worldwide is a powerful way to turn screen time into meaningful learning. Chess helps children develop critical thinking, concentration, problem-solving skills, and confidence — all while having fun.

With online classes, kids can learn from expert coaches from anywhere in the world. Structured lessons cover openings, tactics, checkmates, and endgames, ensuring steady improvement at every level.

Flexible timings, interactive tools, and personalized attention make online chess training convenient and effective for modern families.

With the right guidance and a bit of practice on a physical board, children can confidently participate in tournaments and grow both academically and mentally.

Give your child a smart advantage — start their chess journey today.`
}
];

export default function BlogPage() {
   const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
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
          
          {/* Filters - UPDATED to include all categories */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8 mb-12 md:mb-16 border-b border-slate-100 pb-8 md:pb-10">
            <div className="flex flex-wrap justify-center md:justify-start gap-2">
              {["All", "Education", "Training", "Cognitive", "Mindset", "Tactical"].map((cat) => (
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

      {/* Newsletter Section */}
      <section className="pb-16 md:pb-24 px-4 sm:px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="bg-[#1A1A1A] rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden shadow-2xl">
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
                    Enjoy Grandmaster puzzles, chess news, and tips delivered to your inbox.
                  </p>
                  <form
                    action="https://0cedd0ed.sibforms.com/serve/..."
                    method="POST"
                    target="hidden_iframe"
                    onSubmit={handleSubmit}
                    className="w-full max-w-lg flex flex-col sm:flex-row gap-3 md:gap-4"
                  >
                    <input
                      type="email"
                      name="EMAIL"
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
              <iframe name="hidden_iframe" id="hidden_iframe" style={{ display: 'none' }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}