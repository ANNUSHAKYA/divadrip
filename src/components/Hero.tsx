"use client";

import React from "react";
import { motion } from "framer-motion";

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center bg-secondary-bg overflow-hidden">
      {/* Background Image with Dark Vignette */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&auto=format&fit=crop&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/35 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left z-10 flex flex-col items-start mt-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4 max-w-xl sm:max-w-2xl"
        >
          <span className="text-[10px] sm:text-xs font-poppins font-semibold uppercase tracking-[0.3em] text-accent-nude drop-shadow-xs">
            Diva Drip Couture
          </span>
          <h1 className="font-playfair text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider text-white leading-tight">
            Style.<br />
            Confidence.<br />
            You.
          </h1>
          <p className="font-poppins text-sm sm:text-base text-white/80 leading-relaxed font-light">
            Discover curated fashion designed for women who love elegance and confidence. Find your perfect silhouette today.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#trending"
              className="bg-accent-wine hover:bg-accent-wine/90 text-white text-xs font-poppins font-medium uppercase tracking-[0.2em] px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all text-center"
            >
              Shop Now
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#new-arrivals"
              className="border border-white/60 bg-white/10 hover:bg-white hover:text-primary-text text-white text-xs font-poppins font-medium uppercase tracking-[0.2em] px-8 py-4 rounded-lg backdrop-blur-xs transition-all text-center"
            >
              Explore Collection
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 cursor-pointer z-10 animate-bounce">
        <span className="text-[9px] font-poppins font-medium uppercase tracking-[0.2em] text-white/50">
          Scroll Down
        </span>
        <div className="w-[1px] h-6 bg-white/40" />
      </div>
    </section>
  );
};
