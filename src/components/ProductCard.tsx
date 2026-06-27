"use client";

import React, { useState } from "react";
import { Product } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { Heart, Eye, ShoppingBag } from "lucide-react";
import Image from "next/image";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { toggleWishlist, isInWishlist, addToCart, setQuickViewProduct } = useShop();
  const [isHovered, setIsHovered] = useState(false);

  const isFav = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Default to first size and first color
    const size = product.sizes[0] || "S";
    const color = product.colors[0]?.name || "Nude";
    addToCart(product, 1, size, color);
  };

  return (
    <div
      className="group relative flex flex-col bg-white rounded-xl overflow-hidden border border-accent-nude/20 shadow-xs hover:shadow-md transition-all duration-500"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image and Overlay Actions */}
      <div className="relative aspect-[3/4] w-full bg-secondary-bg overflow-hidden cursor-pointer" onClick={() => setQuickViewProduct(product)}>
        {/* Main Image */}
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-700 ease-out ${
            isHovered ? "scale-105 opacity-0" : "scale-100 opacity-100"
          }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Hover Alternative Image */}
        <Image
          src={product.images[1]}
          alt={product.name}
          fill
          className={`object-cover transition-all duration-700 ease-out absolute inset-0 ${
            isHovered ? "scale-100 opacity-100" : "scale-95 opacity-0"
          }`}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.isNew && (
            <span className="bg-accent-nude/95 backdrop-blur-xs text-primary-text font-poppins text-[9px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md">
              New
            </span>
          )}
          {product.isSale && (
            <span className="bg-accent-wine text-white font-poppins text-[9px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md">
              Sale
            </span>
          )}
          {product.isBestSeller && !product.isNew && (
            <span className="bg-accent-gold text-white font-poppins text-[9px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-md">
              Best Seller
            </span>
          )}
        </div>

        {/* Floating Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 z-10 p-2 rounded-full shadow-sm backdrop-blur-xs transition-all duration-300 hover:scale-110 ${
            isFav
              ? "bg-accent-wine text-white"
              : "bg-white/80 hover:bg-white text-primary-text/70 hover:text-accent-wine"
          }`}
          aria-label="Wishlist toggle"
        >
          <Heart className={`w-3.5 h-3.5 ${isFav ? "fill-white" : ""}`} />
        </button>

        {/* Hover Action Overlay (Desktop Only) */}
        <div className="hidden md:flex absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-col gap-2 z-10 justify-end">
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-white hover:bg-accent-wine hover:text-white text-primary-text text-[10px] font-poppins font-medium uppercase tracking-widest py-2.5 rounded-lg shadow-sm transition-all duration-300 flex items-center justify-center space-x-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setQuickViewProduct(product);
              }}
              className="bg-white/90 hover:bg-white text-primary-text p-2.5 rounded-lg shadow-sm transition-all duration-300"
              title="Quick View"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Info Block */}
      <div className="p-4 flex flex-col flex-1 justify-between bg-white relative z-20">
        <div className="space-y-1">
          <div className="flex justify-between items-baseline gap-2">
            <h3
              className="text-xs font-poppins font-medium text-primary-text hover:text-accent-wine transition-colors line-clamp-1 cursor-pointer"
              onClick={() => setQuickViewProduct(product)}
            >
              {product.name}
            </h3>
            <span className="text-[10px] font-poppins font-semibold uppercase tracking-widest text-primary-text/40">
              {product.category === 'new-arrivals' ? 'new' : product.category}
            </span>
          </div>
          <p className="text-[10px] text-primary-text/50 font-poppins line-clamp-1">
            {product.colors.map(c => c.name).join(", ")}
          </p>
        </div>

        <div className="flex items-center justify-between mt-3 pt-2 border-t border-accent-nude/10">
          <div className="flex items-baseline space-x-1.5">
            <span className="text-xs font-poppins font-bold text-accent-wine">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-[10px] font-poppins text-primary-text/40 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>

          {/* Color Swatch Dots */}
          <div className="flex space-x-1">
            {product.colors.slice(0, 3).map((col) => (
              <span
                key={col.name}
                className="w-2.5 h-2.5 rounded-full border border-black/10"
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[9px] font-poppins text-primary-text/40 font-semibold pl-0.5">
                +{product.colors.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Mobile View Add-To-Cart (Always Visible at bottom on Mobile) */}
        <button
          onClick={handleAddToCart}
          className="md:hidden mt-4 w-full bg-accent-wine hover:bg-accent-wine/90 text-white text-[10px] font-poppins font-medium uppercase tracking-widest py-2 rounded-lg flex items-center justify-center space-x-1.5 transition-colors"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add To Cart</span>
        </button>
      </div>
    </div>
  );
};
