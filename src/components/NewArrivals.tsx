"use client";

import React, { useRef } from "react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const NewArrivals: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Filter products for the New Arrivals section (either category is new-arrivals or marked isNew)
  const newArrivals = PRODUCTS.filter((product) => product.isNew || product.category === "new-arrivals");

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === "left" 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="py-24 bg-primary-bg overflow-hidden" id="new-arrivals">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div className="space-y-3">
            <span className="text-[10px] font-poppins font-semibold uppercase tracking-[0.25em] text-accent-wine">
              Fresh Drops
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-primary-text">
              New Arrivals
            </h2>
            <div className="w-12 h-[1.5px] bg-accent-wine" />
          </div>

          {/* Carousel Arrows */}
          <div className="flex space-x-2 mt-4 sm:mt-0">
            <button
              onClick={() => scroll("left")}
              className="p-3 border border-accent-nude/40 rounded-lg hover:border-accent-wine hover:text-accent-wine transition-colors bg-white shadow-xs"
              aria-label="Previous items"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-3 border border-accent-nude/40 rounded-lg hover:border-accent-wine hover:text-accent-wine transition-colors bg-white shadow-xs"
              aria-label="Next items"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          ref={scrollRef}
          className="flex space-x-6 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-6"
          style={{ scrollBehavior: "smooth" }}
        >
          {newArrivals.map((product) => (
            <div
              key={product.id}
              className="w-[280px] sm:w-[320px] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
