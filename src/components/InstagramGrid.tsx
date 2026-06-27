"use client";

import React from "react";
import { Instagram } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const INSTA_POSTS = [
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?w=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=500&auto=format&fit=crop&q=80",
];

export const InstagramGrid: React.FC = () => {
  return (
    <section className="py-24 bg-primary-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-poppins font-semibold uppercase tracking-[0.25em] text-accent-wine">
            Social Feed
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-primary-text">
            Shop The Gram
          </h2>
          <p className="text-xs font-poppins text-primary-text/60 leading-relaxed">
            Tag <span className="font-semibold text-accent-wine">#DivaDrip</span> to get featured in our curated lookbook.
          </p>
          <div className="w-12 h-[1.5px] bg-accent-wine mx-auto" />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTA_POSTS.map((url, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer border border-accent-nude/20 shadow-xs"
            >
              <Image
                src={url}
                alt={`Instagram style ${idx + 1}`}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white flex flex-col items-center space-y-2">
                  <Instagram className="w-6 h-6 stroke-[1.5]" />
                  <span className="text-[10px] font-poppins font-medium uppercase tracking-widest">
                    Shop Look
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
