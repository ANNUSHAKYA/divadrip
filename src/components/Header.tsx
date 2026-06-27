"use client";

import React, { useState, useEffect } from "react";
import { useShop } from "@/context/ShopContext";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export const Header: React.FC = () => {
  const {
    cartCount,
    wishlist,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "New Arrivals", href: "#new-arrivals" },
    { name: "Shop", href: "#trending" },
    { name: "Dresses", href: "#" },
    { name: "Co-ords", href: "#" },
    { name: "Tops", href: "#" },
    { name: "Bottoms", href: "#" },
    { name: "Sale", href: "#" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-primary-bg/85 backdrop-blur-md border-b border-accent-nude/20 py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden text-primary-text hover:text-accent-wine transition-colors"
            aria-label="Open menu"
            id="mobile-menu-toggle-btn"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="font-playfair text-xl sm:text-2xl font-bold tracking-[0.25em] text-primary-text hover:text-accent-wine transition-colors">
              DIVA DRIP
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-[10px] xl:text-xs font-poppins font-medium tracking-[0.15em] uppercase text-primary-text/80 hover:text-accent-wine hover-underline transition-colors py-1"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Utility Icons */}
          <div className="flex items-center space-x-4 sm:space-x-5">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-primary-text hover:text-accent-wine transition-colors p-1"
              aria-label="Search"
              id="search-btn"
            >
              <Search className="w-5 h-5 stroke-[1.5]" />
            </button>

            <button
              onClick={() => setWishlistOpen(true)}
              className="text-primary-text hover:text-accent-wine transition-colors p-1 relative"
              aria-label="Wishlist"
              id="wishlist-btn"
            >
              <Heart className="w-5 h-5 stroke-[1.5]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-wine text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-poppins font-semibold">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setCartOpen(true)}
              className="text-primary-text hover:text-accent-wine transition-colors p-1 relative"
              aria-label="Cart"
              id="cart-btn"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent-wine text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-poppins font-semibold animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            <Link
              href="#"
              className="hidden sm:inline-block text-primary-text hover:text-accent-wine transition-colors p-1"
              aria-label="Profile"
            >
              <User className="w-5 h-5 stroke-[1.5]" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-xs"
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
              className="fixed top-0 bottom-0 left-0 w-80 max-w-full bg-primary-bg z-50 shadow-2xl flex flex-col p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-accent-nude/30 pb-4 mb-6">
                <span className="font-playfair text-lg font-bold tracking-[0.2em] text-primary-text">
                  DIVA DRIP
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-primary-text/60 hover:text-accent-wine transition-colors p-1"
                  aria-label="Close menu"
                  id="close-mobile-menu-btn"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col space-y-4 mb-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-poppins font-medium tracking-widest uppercase text-primary-text/90 hover:text-accent-wine transition-colors py-2 border-b border-accent-nude/10"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>

              {/* Account Link for Mobile */}
              <div className="mt-auto border-t border-accent-nude/30 pt-6 flex items-center space-x-3 text-primary-text/80">
                <User className="w-5 h-5 stroke-[1.5]" />
                <Link
                  href="#"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-poppins font-medium uppercase tracking-widest hover:text-accent-wine transition-colors"
                >
                  My Account / Sign In
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
