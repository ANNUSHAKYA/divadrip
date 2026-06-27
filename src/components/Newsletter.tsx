"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle } from "lucide-react";

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-primary-bg">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-secondary-bg border border-accent-nude/45 rounded-3xl p-8 sm:p-12 md:p-16 text-center space-y-6 shadow-sm">
          
          <div className="max-w-xl mx-auto space-y-3">
            <span className="text-[10px] font-poppins font-semibold uppercase tracking-[0.3em] text-accent-wine">
              Join The Club
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold tracking-wide text-primary-text">
              Subscribe For Lookbooks & Drops
            </h2>
            <p className="font-poppins text-xs text-primary-text/60 leading-relaxed">
              Sign up today and receive <span className="font-semibold text-accent-wine">10% off your first order</span>, exclusive access to secret sales, and fresh drops.
            </p>
          </div>

          <div className="max-w-md mx-auto pt-4">
            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center space-y-2 text-accent-wine"
              >
                <CheckCircle className="w-8 h-8 stroke-[1.5]" />
                <h3 className="text-xs font-poppins font-semibold uppercase tracking-widest">
                  Welcome to Diva Drip!
                </h3>
                <p className="text-[11px] text-primary-text/60">
                  Your 10% coupon has been sent to your inbox.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-text/40" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-white border border-accent-nude/65 rounded-xl pl-10 pr-4 py-3.5 text-xs font-poppins outline-none focus:border-accent-wine transition-colors placeholder-primary-text/35"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-accent-wine hover:bg-accent-wine/90 text-white text-xs font-poppins font-medium uppercase tracking-[0.15em] px-8 py-3.5 rounded-xl transition-all duration-300 shrink-0 shadow-sm"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
