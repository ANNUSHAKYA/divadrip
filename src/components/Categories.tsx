"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

interface CategoryItem {
  name: string;
  image: string;
  href: string;
  gridSpan?: string;
}

const CATEGORIES: CategoryItem[] = [
  {
    name: "Dresses",
    image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&auto=format&fit=crop&q=80",
    href: "#trending",
    gridSpan: "md:col-span-2 md:row-span-2",
  },
  {
    name: "Co-ords",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&auto=format&fit=crop&q=80",
    href: "#trending",
  },
  {
    name: "Tops",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&auto=format&fit=crop&q=80",
    href: "#trending",
  },
  {
    name: "Oversized Tees",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&auto=format&fit=crop&q=80",
    href: "#trending",
  },
  {
    name: "Bottom Wear",
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800&auto=format&fit=crop&q=80",
    href: "#trending",
  },
  {
    name: "New Arrivals",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80",
    href: "#new-arrivals",
    gridSpan: "md:col-span-2",
  },
];

export const Categories: React.FC = () => {
  return (
    <section className="py-24 bg-primary-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <span className="text-[10px] font-poppins font-semibold uppercase tracking-[0.25em] text-accent-wine">
            Curated Styles
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-primary-text">
            Shop By Category
          </h2>
          <div className="w-12 h-[1.5px] bg-accent-wine mx-auto" />
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-[220px] md:auto-rows-[250px]">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className={`group relative rounded-2xl overflow-hidden border border-accent-nude/20 shadow-xs cursor-pointer ${
                cat.gridSpan || ""
              }`}
            >
              <Link href={cat.href} className="absolute inset-0 block">
                {/* Image */}
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/85 transition-all duration-300" />

                {/* Text and Actions */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="space-y-1">
                    <h3 className="font-playfair text-xl sm:text-2xl font-bold text-white tracking-wide">
                      {cat.name}
                    </h3>
                    <p className="text-[10px] font-poppins font-semibold uppercase tracking-[0.15em] text-accent-nude opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore Collection &rarr;
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
