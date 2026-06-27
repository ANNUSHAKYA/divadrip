"use client";

import React from "react";
import { useShop } from "@/context/ShopContext";
import { X, Heart, ShoppingBag, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const WishlistDrawer: React.FC = () => {
  const {
    wishlist,
    wishlistOpen,
    setWishlistOpen,
    toggleWishlist,
    addToCart,
    setQuickViewProduct,
  } = useShop();

  const handleAddToCart = (product: any) => {
    // Default to first size and first color
    const size = product.sizes[0] || "S";
    const color = product.colors[0]?.name || "Nude";
    addToCart(product, 1, size, color);
    setWishlistOpen(false);
  };

  const handleQuickView = (product: any) => {
    setQuickViewProduct(product);
    setWishlistOpen(false);
  };

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 bg-black z-50"
            id="wishlist-drawer-backdrop"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[440px] bg-primary-bg z-50 shadow-2xl flex flex-col"
            id="wishlist-drawer-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-accent-nude/30">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-accent-wine fill-accent-wine" />
                <h2 className="text-sm font-poppins font-medium uppercase tracking-widest text-primary-text">
                  Your Wishlist ({wishlist.length})
                </h2>
              </div>
              <button
                onClick={() => setWishlistOpen(false)}
                className="text-primary-text/60 hover:text-accent-wine transition-colors p-1"
                aria-label="Close wishlist"
                id="close-wishlist-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wishlist Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 no-scrollbar">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <Heart className="w-12 h-12 text-accent-nude stroke-[1.2]" />
                  <p className="text-xs font-poppins tracking-widest text-primary-text/60 uppercase">
                    Your wishlist is empty.
                  </p>
                  <button
                    onClick={() => setWishlistOpen(false)}
                    className="text-xs font-poppins font-semibold uppercase tracking-widest text-accent-wine hover:underline transition-all"
                  >
                    Explore Boutique
                  </button>
                </div>
              ) : (
                wishlist.map((product) => (
                  <div
                    key={product.id}
                    className="flex space-x-4 pb-6 border-b border-accent-nude/20"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-28 bg-secondary-bg rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h3 className="text-xs font-poppins font-medium text-primary-text line-clamp-1">
                            {product.name}
                          </h3>
                          <span className="text-xs font-poppins font-semibold text-accent-wine">
                            ${product.price}
                          </span>
                        </div>
                        <p className="text-[10px] font-poppins text-primary-text/50 uppercase tracking-widest mt-1">
                          Category: {product.category.replace("-", " ")}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center space-x-2 mt-4">
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="flex-1 bg-accent-wine hover:bg-accent-wine/90 text-white text-[10px] font-poppins font-medium uppercase tracking-widest py-2 rounded-md transition-colors flex items-center justify-center space-x-1"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add To Cart</span>
                        </button>

                        <button
                          onClick={() => handleQuickView(product)}
                          className="border border-accent-nude hover:bg-white text-primary-text text-[10px] font-poppins font-medium uppercase tracking-widest p-2 rounded-md transition-colors"
                          title="Quick View"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>

                        <button
                          onClick={() => toggleWishlist(product)}
                          className="text-accent-wine hover:text-accent-wine/80 transition-colors p-2"
                          aria-label="Remove from wishlist"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
