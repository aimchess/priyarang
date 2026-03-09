import React from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react"; // Removed Share2 import here
import { BLOG_POSTS } from "../blogData"; 
import ShareButton from "@/components/shareButton"; // 1. Import your new Client Component

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostDetail({ params }) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-2xl font-black mb-4 uppercase text-slate-900">Article Not Found</h1>
          <Link href="/blog" className="text-blue-600 font-bold hover:underline">Return to Journal</Link>
        </div>
      </div>
    );
  }

  return (
    <article className="bg-white min-h-screen pb-20 font-sans">
      {/* Header / Hero Section */}
      <div className="relative h-[50vh] md:h-[60vh] w-full overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-20 container mx-auto">
          <Link 
            href="/blog" 
            className="flex items-center gap-2 text-white/80 font-bold text-[10px] uppercase tracking-[0.2em] mb-6 hover:text-white transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Journal
          </Link>
          <div className="bg-[#F59E0B] self-start px-4 py-1.5 rounded-full text-[9px] font-[1000] uppercase tracking-widest text-black mb-4">
            {post.category}
          </div>
          <h1 className="text-3xl md:text-7xl font-[1000] text-white uppercase tracking-tighter leading-[0.9] max-w-4xl italic">
            {post.title}
          </h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 max-w-3xl -mt-12 relative z-10">
        <div className="bg-white p-8 md:p-14 shadow-2xl rounded-[2rem] md:rounded-[3rem] border border-slate-100">
          
          <div className="flex flex-wrap items-center justify-between gap-6 pb-10 border-b border-slate-100 mb-10">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Writer</p>
                  <p className="text-sm font-bold text-slate-900">{post.author}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase text-slate-400 tracking-widest">Date</p>
                  <p className="text-sm font-bold text-slate-900">{post.date}</p>
                </div>
              </div>
            </div>

            {/* 2. Using the Client Component Share Button here */}
            <ShareButton title={post.title} />

          </div>

          <div className="prose prose-slate max-w-none">
            <p className="text-xl md:text-2xl font-bold text-slate-900 mb-8 leading-relaxed italic border-l-4 border-blue-600 pl-6">
              {post.desc}
            </p>
            
            <div className="space-y-6 text-slate-600 font-medium leading-loose text-lg">
               <p>
                Chess is often called the "Gymnasium of the Mind." In this detailed exploration of 
                <strong> {post.category}</strong>, we dive deep into the strategic patterns and psychological 
                fortitude required to master the board.
               </p>
               <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight pt-4">Strategic Overview</h2>
               <p>
                Whether you're looking at the geometric precision of the board or handling tournament 
                nerves, the key is consistency. Modern training methods, as seen in {post.title}, 
                have revolutionized how we approach the game today.
               </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}