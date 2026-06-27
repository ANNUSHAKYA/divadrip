"use client";

import React, { useState } from "react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";

export const Trending: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"all" | "dresses" | "co-ords" | "tops">("all");

  const filterTabs = [
    { id: "all", name: "All Styles" },
    { id: "dresses", name: "Dresses" },
    { id: "co-ords", name: "Co-ords" },
    { id: "tops", name: "Tops" },
  ] as const;

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeTab === "all") {
      // Exclude new-arrivals category specifically since they're in the New Arrivals carousel, or display everything
      return product.category !== "new-arrivals";
    }
    return product.category === activeTab;
  });

  return (
    <section className="py-24 bg-secondary-bg" id="trending">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="text-[10px] font-poppins font-semibold uppercase tracking-[0.25em] text-accent-wine">
            Most Loved
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-primary-text">
            Trending Collection
          </h2>
          <div className="w-12 h-[1.5px] bg-accent-wine mx-auto" />
        </div>

        {/* Tab Filters */}
        <div className="flex justify-center space-x-2 sm:space-x-4 mb-12 flex-wrap gap-y-2">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 text-xs font-poppins font-medium uppercase tracking-widest rounded-lg transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-accent-wine text-white shadow-xs"
                  : "bg-white hover:bg-accent-nude/20 text-primary-text border border-accent-nude/30"
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
