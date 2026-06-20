"use client";

import React, { useState } from "react";

interface NewsletterCTAProps {
  title: string;
  description: string;
  variant?: "standard" | "compact";
}

export function NewsletterCTA({ title, description, variant = "standard" }: NewsletterCTAProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setIsSubmitted(true);
    }
  };

  if (variant === "compact") {
    return (
      <section id="guide" className="w-full flex justify-center bg-cream py-16">
        <div className="w-full max-w-[780px] px-6 md:px-10 flex flex-col items-center text-center">
          {!isSubmitted ? (
            <>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-3">{title}</h2>
              <p className="text-gray-500 text-sm mb-8">{description}</p>
              <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-brown focus:ring-2 focus:ring-brown/20 transition-all bg-white text-gray-800"
                />
                <button
                  type="submit"
                  className="bg-brown hover:bg-brown-dark text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                  Download Guide
                </button>
              </form>
              <p className="text-gray-400 text-xs mt-4">No spam. Only clarity. Unsubscribe anytime.</p>
            </>
          ) : (
            <div className="flex flex-col items-center py-4">
              <span className="text-3xl mb-3">✉️</span>
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-2">Check your inbox!</h2>
              <p className="text-gray-500 text-sm max-w-md">
                We&apos;ve sent the guide to <span className="font-semibold text-gray-800">{email}</span>. Reset your stress in just 3 days!
              </p>
            </div>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="guide" className="w-full flex justify-center pb-20 bg-white">
      <div className="w-full max-w-[1100px] px-6 md:px-10">
        <div className="bg-cream rounded-3xl px-8 py-14 flex flex-col items-center text-center">
          {!isSubmitted ? (
            <>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-3">{title}</h2>
              <p className="text-gray-500 max-w-lg mb-8 text-sm leading-relaxed">{description}</p>
              <form className="flex flex-col sm:flex-row gap-3 w-full max-w-md" onSubmit={handleSubmit}>
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-3 rounded-full border border-gray-200 text-sm focus:outline-none focus:border-brown focus:ring-2 focus:ring-brown/20 transition-all bg-white text-gray-800"
                />
                <button
                  type="submit"
                  className="bg-brown hover:bg-brown-dark text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                  Download Guide
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center">
              <span className="text-3xl mb-3">✉️</span>
              <h2 className="font-heading text-xl font-bold text-gray-900 mb-2">Check your inbox!</h2>
              <p className="text-gray-500 text-sm max-w-md leading-relaxed">
                We&apos;ve sent the guide to <span className="font-semibold text-gray-800">{email}</span>. Get ready to transform your focus!
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
