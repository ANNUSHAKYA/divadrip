"use client";

import React from "react";
import { useShop } from "@/context/ShopContext";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
  } = useShop();

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-black z-50"
            id="cart-drawer-backdrop"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[440px] bg-primary-bg z-50 shadow-2xl flex flex-col"
            id="cart-drawer-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-accent-nude/30">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-accent-wine" />
                <h2 className="text-sm font-poppins font-medium uppercase tracking-widest text-primary-text">
                  Your Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
                </h2>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="text-primary-text/60 hover:text-accent-wine transition-colors p-1"
                aria-label="Close cart"
                id="close-cart-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 no-scrollbar">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <ShoppingBag className="w-12 h-12 text-accent-nude stroke-[1.2]" />
                  <p className="text-xs font-poppins tracking-widest text-primary-text/60 uppercase">
                    Your cart is currently empty.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="text-xs font-poppins font-semibold uppercase tracking-widest text-accent-wine hover:underline transition-all"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${idx}`}
                    className="flex space-x-4 pb-6 border-b border-accent-nude/20"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-28 bg-secondary-bg rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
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
                            {item.product.name}
                          </h3>
                          <span className="text-xs font-poppins font-semibold text-accent-wine">
                            ${item.product.price * item.quantity}
                          </span>
                        </div>
                        <p className="text-[10px] font-poppins text-primary-text/50 uppercase tracking-widest mt-1">
                          Size: {item.selectedSize} / Color: {item.selectedColor}
                        </p>
                      </div>

                      {/* Quantity Selector & Remove */}
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center border border-accent-nude/40 rounded-md overflow-hidden bg-white">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity - 1
                              )
                            }
                            className="p-1.5 hover:bg-secondary-bg text-primary-text/75 hover:text-accent-wine transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-poppins font-semibold select-none text-primary-text">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.selectedSize,
                                item.selectedColor,
                                item.quantity + 1
                              )
                            }
                            className="p-1.5 hover:bg-secondary-bg text-primary-text/75 hover:text-accent-wine transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() =>
                            removeFromCart(
                              item.product.id,
                              item.selectedSize,
                              item.selectedColor
                            )
                          }
                          className="text-primary-text/45 hover:text-accent-wine transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="border-t border-accent-nude/40 px-6 py-6 bg-secondary-bg space-y-4">
                <div className="flex justify-between items-center text-xs font-poppins font-semibold uppercase tracking-widest text-primary-text">
                  <span>Subtotal</span>
                  <span>${cartTotal}</span>
                </div>
                <p className="text-[10px] text-primary-text/50">
                  Shipping, taxes, and discounts calculated at checkout.
                </p>
                <div className="space-y-3 pt-2">
                  <button className="w-full bg-accent-wine hover:bg-accent-wine/90 text-white text-xs font-poppins font-medium uppercase tracking-widest py-3.5 rounded-lg shadow-sm hover:shadow transition-all duration-300">
                    Proceed to Checkout
                  </button>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="w-full border border-accent-nude hover:bg-white text-primary-text text-xs font-poppins font-medium uppercase tracking-widest py-3.5 rounded-lg transition-all duration-300"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
