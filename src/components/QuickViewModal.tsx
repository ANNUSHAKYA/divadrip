"use client";

import React, { useState, useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import { X, Plus, Minus, Heart, Star, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Reset local selection states when product changes
  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.sizes[0] || "");
      setSelectedColor(quickViewProduct.colors[0]?.name || "");
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity, selectedSize, selectedColor);
    setQuickViewProduct(null); // Close modal
  };

  const isFav = isInWishlist(quickViewProduct.id);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 bg-black"
          id="quickview-backdrop"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative bg-primary-bg w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col md:flex-row"
          id="quickview-modal-content"
        >
          {/* Close button */}
          <button
            onClick={() => setQuickViewProduct(null)}
            className="absolute top-4 right-4 z-20 bg-white/80 hover:bg-white text-primary-text hover:text-accent-wine transition-colors p-2 rounded-full shadow-sm"
            aria-label="Close details"
            id="close-quickview-btn"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: Product Images */}
          <div className="md:w-1/2 relative bg-secondary-bg min-h-[300px] md:min-h-[500px]">
            <Image
              src={quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {/* Promo Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
              {quickViewProduct.isNew && (
                <span className="bg-accent-nude text-primary-text font-poppins text-[9px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-xs">
                  New
                </span>
              )}
              {quickViewProduct.isSale && (
                <span className="bg-accent-wine text-white font-poppins text-[9px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-xs">
                  Sale
                </span>
              )}
            </div>
          </div>

          {/* Right: Product details */}
          <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto no-scrollbar flex flex-col justify-between max-h-[60vh] md:max-h-[90vh]">
            <div className="space-y-6">
              {/* Category & Title */}
              <div>
                <span className="text-[10px] font-poppins font-medium uppercase tracking-widest text-accent-wine">
                  {quickViewProduct.category.replace("-", " ")}
                </span>
                <h2 className="font-playfair text-xl sm:text-2xl font-bold tracking-wide text-primary-text mt-1">
                  {quickViewProduct.name}
                </h2>
              </div>

              {/* Price & Rating */}
              <div className="flex items-center justify-between border-b border-accent-nude/20 pb-4">
                <div className="flex items-baseline space-x-2">
                  <span className="text-lg font-poppins font-semibold text-primary-text">
                    ${quickViewProduct.price}
                  </span>
                  {quickViewProduct.originalPrice && (
                    <span className="text-sm font-poppins text-primary-text/40 line-through">
                      ${quickViewProduct.originalPrice}
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-1.5">
                  <div className="flex items-center text-accent-gold">
                    <Star className="w-4 h-4 fill-accent-gold stroke-none" />
                  </div>
                  <span className="text-xs font-poppins font-bold text-primary-text">
                    {quickViewProduct.rating}
                  </span>
                  <span className="text-[11px] font-poppins text-primary-text/40">
                    ({quickViewProduct.reviewsCount} reviews)
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs font-poppins text-primary-text/75 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {/* Color Selector */}
              <div className="space-y-2">
                <span className="text-xs font-poppins font-semibold uppercase tracking-widest text-primary-text/70">
                  Color: {selectedColor}
                </span>
                <div className="flex space-x-3">
                  {quickViewProduct.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-7 h-7 rounded-full border flex items-center justify-center p-0.5 transition-all duration-300 ${
                        selectedColor === color.name
                          ? "border-accent-wine scale-110 shadow-xs"
                          : "border-accent-nude/40 hover:scale-105"
                      }`}
                      title={color.name}
                    >
                      <span
                        className="w-full h-full rounded-full border border-black/10"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <span className="text-xs font-poppins font-semibold uppercase tracking-widest text-primary-text/70">
                  Select Size: {selectedSize}
                </span>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border text-xs font-poppins font-semibold rounded-lg transition-all duration-300 ${
                        selectedSize === size
                          ? "bg-accent-wine border-accent-wine text-white shadow-xs"
                          : "border-accent-nude/40 hover:border-accent-wine/60 text-primary-text/80"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Buy & Cart CTA Actions */}
            <div className="mt-8 border-t border-accent-nude/20 pt-6 space-y-4">
              <div className="flex items-center space-x-4">
                {/* Quantity */}
                <div className="flex items-center border border-accent-nude/50 rounded-lg overflow-hidden bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3.5 hover:bg-secondary-bg text-primary-text/70 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-poppins font-semibold text-primary-text min-w-[20px] text-center select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3.5 hover:bg-secondary-bg text-primary-text/70 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-accent-wine hover:bg-accent-wine/90 text-white text-xs font-poppins font-medium uppercase tracking-widest py-3.5 rounded-lg shadow-sm hover:shadow transition-all duration-300 flex items-center justify-center space-x-2"
                  id="add-to-cart-quickview-btn"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                {/* Wishlist toggle */}
                <button
                  onClick={() => toggleWishlist(quickViewProduct)}
                  className={`p-3.5 border rounded-lg transition-all duration-300 ${
                    isFav
                      ? "border-accent-wine text-accent-wine bg-accent-wine/5 scale-105"
                      : "border-accent-nude/50 hover:border-accent-wine text-primary-text/60"
                  }`}
                  aria-label="Add to wishlist"
                >
                  <Heart className={`w-4 h-4 ${isFav ? "fill-accent-wine" : ""}`} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
