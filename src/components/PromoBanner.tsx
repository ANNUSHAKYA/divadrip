"use client";

import React from "react";
import { motion } from "framer-motion";

export const PromoBanner: React.FC = () => {
  return (
    <section className="relative py-32 bg-primary-bg overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-100"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80')`
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" />
      </div>

      {/* Content Panel */}
      <div className="relative max-w-4xl mx-auto px-6 text-center z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-4"
        >
          <span className="text-[10px] font-poppins font-semibold uppercase tracking-[0.3em] text-accent-nude">
            Season Highlights
          </span>
          <h2 className="font-playfair text-3xl sm:text-5xl font-bold tracking-wide text-white leading-tight">
            Elevate Your Everyday Style
          </h2>
          <p className="font-poppins text-xs sm:text-sm text-white/80 max-w-lg mx-auto font-light leading-relaxed">
            Curated silhouettes designed with luxury fabrics and minimalist details. Step out in style and command attention.
          </p>
          <div className="pt-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#trending"
              className="inline-block bg-accent-wine hover:bg-accent-wine/90 text-white text-xs font-poppins font-medium uppercase tracking-[0.2em] px-8 py-4 rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              Shop Collection
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
