"use client";

import React from "react";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const REVIEWS = [
  {
    name: "Elena R.",
    role: "Verified Buyer",
    rating: 5,
    text: "The Aurelia Satin Dress is absolutely breathtaking! The fabric is so heavy and fluid, it feels like custom couture. I got so many compliments at my gallery opening.",
  },
  {
    name: "Chloe M.",
    role: "Verified Buyer",
    rating: 5,
    text: "So impressed with the speed of shipping and customer support. The Sloane Trousers fit my waist perfectly—which is usually impossible to find off-the-rack!",
  },
  {
    name: "Siena K.",
    role: "Verified Buyer",
    rating: 5,
    text: "Minimalist fashion at its absolute best. The Loungewear Cashmere set is my absolute favorite. It is super soft, elegant, and comfortable. Highly recommend!",
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-secondary-bg" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-poppins font-semibold uppercase tracking-[0.25em] text-accent-wine">
            Diva Voices
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-primary-text">
            Client Testimonials
          </h2>
          <div className="w-12 h-[1.5px] bg-accent-wine mx-auto" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-accent-nude/30 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow duration-300"
            >
              <div className="space-y-4">
                {/* Rating */}
                <div className="flex text-accent-gold space-x-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-accent-gold stroke-none" />
                  ))}
                </div>
                {/* Quote Text */}
                <p className="text-xs font-poppins text-primary-text/75 italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              {/* Author Details */}
              <div className="border-t border-accent-nude/10 pt-4 mt-6 flex justify-between items-center">
                <div>
                  <h4 className="text-xs font-poppins font-bold text-primary-text">
                    {review.name}
                  </h4>
                  <span className="text-[10px] text-primary-text/45 uppercase tracking-widest">
                    {review.role}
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
