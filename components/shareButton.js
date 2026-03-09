"use client"; // This is a client component

import React, { useState } from "react";
import { Share2, Check } from "lucide-react";

export default function ShareButton({ title }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: title,
      url: window.location.href,
    };

    // Use Web Share API if available (mobile/modern browsers)
    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      // Fallback: Copy to clipboard
      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
      } catch (err) {
        console.error("Failed to copy:", err);
      }
    }
  };

  return (
    <button 
      onClick={handleShare}
      className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-all flex items-center gap-2 relative"
      title="Share Article"
    >
      {copied ? (
        <>
          <Check size={18} className="text-green-600" />
          <span className="text-[10px] font-bold text-green-600 absolute -top-8 left-1/2 -translate-x-1/2 bg-white px-2 py-1 shadow-md rounded border tracking-widest uppercase">Copied!</span>
        </>
      ) : (
        <Share2 size={18} className="text-slate-600" />
      )}
    </button>
  );
}