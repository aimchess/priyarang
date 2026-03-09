"use client";

import React from "react";
import { motion } from "framer-motion";

export default function VideoOnlySection() {
  // Replace with your actual YouTube ID
  const videoId = "YdnvlntAQH8"; 

  return (
    <section className="py-12 md:py-20 bg-white flex justify-center items-center">
      <div className="container mx-auto px-4 max-w-5xl">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          /* 
             This wrapper creates the thick orange/yellow border 
             and the extreme rounded corners seen in your image 
          */
          className="relative p-2 md:p-3 bg-[#F59E0B] rounded-[2rem] md:rounded-[3rem] shadow-2xl shadow-orange-200/50"
        >
          <div className="relative aspect-video overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
              title="Chess Academy Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            ></iframe>
          </div>
        </motion.div>

      </div>
    </section>
  );
}