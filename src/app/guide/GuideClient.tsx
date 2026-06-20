"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function GuideClient() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes("@")) {
      setIsSubmitted(true);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center w-full bg-[#fdfbf8]">
        <section className="w-full flex justify-center py-12 md:py-20">
          <div className="w-full max-w-[1200px] px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left Column: Content */}
            <div className="flex flex-col items-start">
              <span className="text-xs font-semibold text-brown border border-brown/30 bg-brown/5 rounded-full px-4 py-1.5 mb-6">
                Free Wellness Guide
              </span>
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Reset your <br />
                <span className="text-brown">stress in 3 days</span>
              </h1>
              <p className="text-gray-500 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
                A curated cognitive recovery protocol designed specifically for the digital craftsperson. Escape the burnout cycle without leaving your desk.
              </p>

              {/* Feature List */}
              <div className="flex flex-col gap-6 w-full max-w-xl mb-10">
                {/* Feature 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#e3d7e8] flex items-center justify-center text-[#9d83a5] font-bold text-xs flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-gray-900 text-lg">Micro-Rest Architectures</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Learn how to weave 5-minute recovery windows into high-intensity coding sessions.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#e3d7e8] flex items-center justify-center text-[#9d83a5] font-bold text-xs flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-gray-900 text-lg">Blue Light Detox Protocol</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Specific nutritional and environmental shifts to heal digital eye strain instantly.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#e3d7e8] flex items-center justify-center text-[#9d83a5] font-bold text-xs flex-shrink-0 mt-1">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-gray-900 text-lg">The 72-Hour Reset</h3>
                    <p className="text-gray-500 text-sm mt-1">
                      A step-by-step weekend schedule to recalibrate your nervous system for Monday.
                    </p>
                  </div>
                </div>
              </div>

              {/* Testimonial Banner (Desktop) */}
              <div className="hidden lg:flex items-center gap-4 bg-[#e9d2a5]/30 border border-[#e9d2a5]/50 px-6 py-3.5 rounded-full">
                <div className="flex -space-x-2">
                  <span className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center text-[10px] font-bold">👩‍💻</span>
                  <span className="w-8 h-8 rounded-full border-2 border-white bg-gray-400 flex items-center justify-center text-[10px] font-bold">👨‍💻</span>
                  <span className="w-8 h-8 rounded-full border-2 border-white bg-gray-500 flex items-center justify-center text-[10px] font-bold">🧑‍💻</span>
                </div>
                <p className="text-gray-700 text-xs md:text-sm font-medium">
                  &ldquo;Changed the way I code.&rdquo; &mdash; <span className="font-bold text-gray-900">Senior Eng @ Stripe</span>
                </p>
              </div>
            </div>

            {/* Right Column: Interaction Form Card */}
            <div className="flex justify-center w-full">
              <div className="w-full max-w-[480px] bg-white rounded-3xl p-8 md:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col items-center">

                {!isSubmitted ? (
                  /* Form State */
                  <>
                    {/* Mock Book Cover */}
                    <div className="w-[180px] h-[240px] bg-[#9d83a5] rounded-xl shadow-[5px_10px_20px_rgba(0,0,0,0.15)] flex flex-col justify-between p-4 mb-8 relative overflow-hidden border border-[#8b7293]">
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/5 to-white/10 pointer-events-none" />
                      <div className="border border-white/20 h-full w-full rounded-lg flex flex-col justify-between p-3 text-center text-white">
                        <div>
                          <p className="text-[7px] uppercase tracking-[0.2em] opacity-80">Premium</p>
                          <p className="text-[7px] uppercase tracking-[0.1em] opacity-80 font-semibold mt-0.5">Developer Wellness</p>
                        </div>
                        <div>
                          <p className="font-heading text-xs font-bold leading-tight tracking-wide border-y border-white/20 py-2 my-2 uppercase">
                            Wellness Guide
                          </p>
                          <p className="text-[8px] italic opacity-90 mt-1">&ldquo;Safe for work&rdquo;</p>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <p className="text-[5px] uppercase tracking-wider opacity-75 max-w-[80px]">
                            An actionable framework for high-performing code craftspeople
                          </p>
                          <div className="w-4 h-[1px] bg-white/30 my-1" />
                          <p className="text-[6px] tracking-wide font-medium opacity-90 uppercase">Prince Nandagopal</p>
                        </div>
                      </div>
                    </div>

                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2 text-center">
                      Claim Your Guide
                    </h2>
                    <p className="text-gray-400 text-sm text-center mb-8">
                      Join 12,000+ engineers finding their focus.
                    </p>

                    <form className="w-full flex flex-col gap-5" onSubmit={handleSubmit}>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="johnson@gmail.com"
                          className="w-full px-5 py-4 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brown focus:ring-2 focus:ring-brown/20 transition-all bg-gray-50 text-gray-800"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-brown hover:bg-brown-dark text-white py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm"
                      >
                        Download Now
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                      </button>
                    </form>

                    <p className="text-gray-400 text-[10px] leading-relaxed text-center mt-6 max-w-[320px]">
                      By downloading, you agree to our privacy policy. We send one high-quality wellness tip per week. No spam.
                    </p>
                  </>
                ) : (
                  /* Success State */
                  <div className="w-full flex flex-col items-center">
                    {/* Check icon */}
                    <div className="w-16 h-16 rounded-full bg-brown/10 flex items-center justify-center text-brown mb-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="32"
                        height="32"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                    </div>

                    <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-4 text-center">
                      Your guide is ready
                    </h2>
                    <p className="text-gray-500 text-sm text-center leading-relaxed mb-8">
                      We&apos;ve sent a copy to your inbox. You can also download it directly below to start your journey toward digital balance today.
                    </p>

                    {/* Download button */}
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="w-full border-2 border-brown text-brown hover:bg-brown hover:text-white py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 mb-10 text-center"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                      </svg>
                      Download Guide
                    </a>

                    {/* Divider line */}
                    <div className="w-full h-[1px] bg-gray-100 mb-8" />

                    {/* Upsell Banner */}
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-gray-900 mb-3 text-center">
                      Don&apos;t stop at just 3 days!
                    </h3>
                    <p className="text-gray-500 text-sm text-center leading-relaxed mb-8">
                      Most people go back to stress after day 3. Unlock full 30-day system for just ₹9.
                    </p>

                    <div className="w-full flex items-center justify-between gap-4 bg-cream rounded-2xl p-4 border border-cream-dark mb-2">
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                          Special Price
                        </span>
                        <span className="font-heading text-2xl font-bold text-gray-950 leading-tight">
                          ₹9
                        </span>
                      </div>
                      <Link
                        href="/services"
                        className="bg-brown hover:bg-brown-dark text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 text-center"
                      >
                        Unlock Full System
                      </Link>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Testimonial Banner (Mobile/Tablet) */}
            <div className="lg:hidden flex items-center justify-center gap-4 bg-[#e9d2a5]/30 border border-[#e9d2a5]/50 px-6 py-3.5 rounded-full w-full max-w-sm mx-auto mt-6">
              <div className="flex -space-x-2">
                <span className="w-8 h-8 rounded-full border-2 border-white bg-gray-300 flex items-center justify-center text-[10px] font-bold">👩‍💻</span>
                <span className="w-8 h-8 rounded-full border-2 border-white bg-gray-400 flex items-center justify-center text-[10px] font-bold">👨‍💻</span>
                <span className="w-8 h-8 rounded-full border-2 border-white bg-gray-500 flex items-center justify-center text-[10px] font-bold">🧑‍💻</span>
              </div>
              <p className="text-gray-700 text-xs md:text-sm font-medium">
                &ldquo;Changed the way I code.&rdquo; &mdash; <span className="font-bold text-gray-900">Senior Eng @ Stripe</span>
              </p>
            </div>

          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
