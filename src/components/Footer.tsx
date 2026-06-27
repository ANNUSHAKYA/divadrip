"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter, MessageSquare, Mail, Phone, MapPin } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary-bg border-t border-accent-nude/40 pt-16 pb-8 text-primary-text" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand Info */}
        <div className="space-y-4">
          <h2 className="font-playfair text-xl font-bold tracking-[0.25em] text-primary-text mb-4">
            DIVA DRIP
          </h2>
          <p className="text-xs text-primary-text/70 font-poppins leading-relaxed max-w-sm">
            Discover modern women's fashion that blends minimalist luxury with elegant design. Formulated for women who style with absolute confidence.
          </p>
          <div className="flex space-x-4 pt-2">
            <Link href="#" className="text-primary-text/60 hover:text-accent-wine transition-colors">
              <Instagram className="w-4 h-4" />
            </Link>
            <Link href="#" className="text-primary-text/60 hover:text-accent-wine transition-colors">
              <Facebook className="w-4 h-4" />
            </Link>
            <Link href="#" className="text-primary-text/60 hover:text-accent-wine transition-colors">
              <Twitter className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xs font-poppins font-semibold uppercase tracking-widest text-primary-text mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="#" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="#new-arrivals" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link href="#trending" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                Shop Best Sellers
              </Link>
            </li>
            <li>
              <Link href="#" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                About Our Brand
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="text-xs font-poppins font-semibold uppercase tracking-widest text-primary-text mb-4">
            Customer Support
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="#" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                Shipping & Delivery
              </Link>
            </li>
            <li>
              <Link href="#" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                Returns & Exchanges
              </Link>
            </li>
            <li>
              <Link href="#" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                Cash on Delivery Details
              </Link>
            </li>
            <li>
              <Link href="#" className="text-primary-text/70 hover:text-accent-wine transition-colors">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 text-xs">
          <h3 className="text-xs font-poppins font-semibold uppercase tracking-widest text-primary-text mb-4">
            Get In Touch
          </h3>
          <div className="flex items-center space-x-3 text-primary-text/70">
            <MapPin className="w-4 h-4 text-accent-wine shrink-0" />
            <span>102 Boutique Blvd, Fashion District, NY</span>
          </div>
          <div className="flex items-center space-x-3 text-primary-text/70">
            <Phone className="w-4 h-4 text-accent-wine shrink-0" />
            <span>+1 (800) 555-DRIP</span>
          </div>
          <div className="flex items-center space-x-3 text-primary-text/70">
            <Mail className="w-4 h-4 text-accent-wine shrink-0" />
            <span>support@divadrip.com</span>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-accent-nude/20 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-primary-text/50">
        <p>&copy; {new Date().getFullYear()} Diva Drip. All Rights Reserved. Designed for elegance.</p>
        <div className="flex space-x-6 mt-4 sm:mt-0">
          <Link href="#" className="hover:text-accent-wine transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-accent-wine transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-accent-wine transition-colors">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
};
