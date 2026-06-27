"use client";

import React, { useRef, useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import { PRODUCTS } from "@/data/products";
import { X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const SearchOverlay: React.FC = () => {
  const {
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    setQuickViewProduct,
  } = useShop();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  // Filter products based on search query
  const filteredProducts = PRODUCTS.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectProduct = (product: any) => {
    setQuickViewProduct(product);
    setSearchOpen(false);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-primary-bg/95 z-50 backdrop-blur-md overflow-y-auto"
          id="search-overlay"
        >
          <div className="max-w-4xl mx-auto px-6 py-12">
            {/* Close Button */}
            <div className="flex justify-end mb-8">
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="text-primary-text/60 hover:text-accent-wine transition-colors p-2"
                aria-label="Close search"
                id="close-search-btn"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Input Bar */}
            <div className="relative border-b-2 border-accent-nude/40 pb-3 flex items-center mb-10">
              <Search className="w-6 h-6 text-primary-text/40 mr-4" />
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Diva Drip (e.g. Dresses, Satin, Co-ords)..."
                className="w-full bg-transparent border-none outline-none font-playfair text-xl sm:text-2xl text-primary-text placeholder-primary-text/30"
              />
            </div>

            {/* Results Grid */}
            {searchQuery && (
              <div className="space-y-6">
                <p className="text-xs font-poppins font-medium uppercase tracking-widest text-primary-text/50">
                  Search Results ({filteredProducts.length})
                </p>

                {filteredProducts.length === 0 ? (
                  <p className="text-sm font-poppins text-primary-text/60 py-8 text-center">
                    No products found matching "{searchQuery}". Try searching for 'dress', 'co-ord', or 'knit'.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => handleSelectProduct(product)}
                        className="flex space-x-4 p-3 bg-secondary-bg hover:bg-accent-nude/20 rounded-lg cursor-pointer transition-colors duration-300 group"
                      >
                        {/* Thumbnail */}
                        <div className="relative w-16 h-20 bg-primary-bg rounded overflow-hidden shrink-0">
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="64px"
                          />
                        </div>

                        {/* Info */}
                        <div className="flex flex-col justify-center">
                          <h4 className="text-xs font-poppins font-semibold text-primary-text group-hover:text-accent-wine transition-colors line-clamp-1">
                            {product.name}
                          </h4>
                          <p className="text-[10px] text-primary-text/50 uppercase tracking-widest mt-1">
                            {product.category.replace("-", " ")}
                          </p>
                          <span className="text-xs font-poppins font-bold text-accent-wine mt-1">
                            ${product.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Popular Suggestions */}
            {!searchQuery && (
              <div className="space-y-4">
                <p className="text-xs font-poppins font-semibold uppercase tracking-widest text-primary-text/60">
                  Popular Categories
                </p>
                <div className="flex flex-wrap gap-3">
                  {["Dresses", "Co-ords", "Tops", "Oversized Tees", "Bottoms"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSearchQuery(cat)}
                      className="px-4 py-2 bg-secondary-bg hover:bg-accent-nude/30 border border-accent-nude/20 text-xs font-poppins font-medium uppercase tracking-widest rounded-lg transition-colors"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
