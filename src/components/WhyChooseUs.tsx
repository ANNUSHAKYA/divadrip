"use client";

import React from "react";
import { Award, Truck, Banknote, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

const BENEFITS = [
  {
    icon: Award,
    title: "Premium Quality",
    desc: "Every silhouette is tailored using premium textiles to ensure quality that lasts.",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    desc: "Prompt delivery directly to your door with real-time tracking updates.",
  },
  {
    icon: Banknote,
    title: "Cash on Delivery",
    desc: "Secure payment upon delivery for complete peace of mind.",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    desc: "14-day hassle-free returns and exchanges if the fit isn't absolutely perfect.",
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-secondary-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Grid of Benefits */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center p-6 bg-white border border-accent-nude/30 rounded-xl hover:shadow-md transition-shadow duration-300"
              >
                {/* Icon Container */}
                <div className="p-3 bg-secondary-bg border border-accent-gold/20 text-accent-wine rounded-full mb-4">
                  <Icon className="w-6 h-6 stroke-[1.25]" />
                </div>

                {/* Text Details */}
                <h3 className="font-playfair text-sm font-semibold uppercase tracking-wider text-primary-text mb-2">
                  {item.title}
                </h3>
                <p className="text-xs font-poppins text-primary-text/60 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
