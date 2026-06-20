"use client";

import React from "react";
import Link from "next/link";

/* ─────────────────────────────────────────
   Icons
───────────────────────────────────────── */
function DownloadIcon() {
  return (
    <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}

const UpsellIcons = {
  Cognitive: (
    <svg className="w-6 h-6 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m1.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  Posture: (
    <svg className="w-6 h-6 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Focus: (
    <svg className="w-6 h-6 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Detox: (
    <svg className="w-6 h-6 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

/* ─────────────────────────────────────────
   SECTION 1 – Hero / Success Message
───────────────────────────────────────── */
function SuccessHero() {
  return (
    <section className="w-full bg-[#faf7f2] pt-20 pb-16 flex justify-center">
      <div className="w-full max-w-[1100px] px-6 md:px-10 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* Left copy */}
        <div className="flex flex-col gap-6">
          <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1c1410] leading-tight">
            Your guide is ready
          </h1>
          
          <h2 className="text-xl md:text-2xl font-bold text-gray-700">
            Your Payment is Successfully Processed!
          </h2>

          <p className="text-gray-600 text-base leading-relaxed max-w-lg">
            We've sent a copy to your inbox. You can also download it directly below to start your journey toward digital balance today.
          </p>

          <div>
            <button className="inline-flex items-center justify-center border-2 border-[#b26b24] text-[#b26b24] font-bold text-base rounded-full px-8 py-3 transition-all duration-200 hover:bg-[#b26b24] hover:text-white shadow-sm hover:shadow-md">
              <DownloadIcon />
              Download Guide
            </button>
          </div>
        </div>

        {/* Right – PDF mockup */}
        <div className="flex justify-center md:justify-end">
          <div className="relative w-[280px] md:w-[320px]">
            {/* Card shadow base */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#c8e6e0] rounded-2xl opacity-50" />
            <div className="relative bg-white rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col gap-3">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-[#e8f4f2] flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-[#224b51]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Prince Nandagopal</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-[#1c1410]">Wellness Guide<br />30-Day<br />Mockup</h3>
              <div className="space-y-2 mt-2">
                {[80, 65, 75, 50, 90].map((w, i) => (
                  <div key={i} className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-[#c8e6e0] rounded-full" style={{ width: `${w}%` }} />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#c8e6e0] flex items-center justify-center">
                  <svg className="w-4 h-4 text-[#224b51]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <span className="text-xs text-gray-400">30-day clarity system</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SECTION 2 – Upsell
───────────────────────────────────────── */
function UpsellSection() {
  return (
    <section className="w-full bg-[#faf7f2] pb-24 flex justify-center px-4">
      <div className="w-full max-w-[1000px] bg-[#f5f2ec] rounded-3xl p-8 md:p-12 grid md:grid-cols-[1fr_1.2fr] gap-10 md:gap-16 items-center shadow-sm">
        {/* Left Side: Pitch */}
        <div className="flex flex-col gap-6">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1c1410]">
            Want personal guidance?
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Sometimes a guide isn't enough. Get a tailored roadmap for your mental well-being with a focused 1-on-1 session designed for software professionals.
          </p>
          
          <div className="flex flex-col gap-1 mt-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500">Investment</span>
            <span className="font-heading text-4xl font-bold text-[#b26b24]">₹299</span>
          </div>

          <Link
            href="/299-plan"
            className="inline-flex items-center justify-center bg-[#b26b24] hover:bg-[#8f551c] text-white font-bold text-base rounded-full px-8 py-3.5 transition-all duration-200 shadow-md w-fit mt-2 hover:scale-105 active:scale-95"
          >
            Book Now
          </Link>
        </div>

        {/* Right Side: Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="text-[#b26b24]">{UpsellIcons.Cognitive}</div>
            <div>
              <h3 className="font-heading font-bold text-[#1c1410]">Cognitive Load</h3>
              <p className="text-gray-500 text-sm">Strategies to manage burnout.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="text-[#b26b24]">{UpsellIcons.Posture}</div>
            <div>
              <h3 className="font-heading font-bold text-[#1c1410]">Posture & Eye</h3>
              <p className="text-gray-500 text-sm">Physical health for devs.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="text-[#b26b24]">{UpsellIcons.Focus}</div>
            <div>
              <h3 className="font-heading font-bold text-[#1c1410]">Deep Focus</h3>
              <p className="text-gray-500 text-sm">Mastering your flow state.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-3 hover:shadow-md transition-shadow">
            <div className="text-[#b26b24]">{UpsellIcons.Detox}</div>
            <div>
              <h3 className="font-heading font-bold text-[#1c1410]">Digital Detox</h3>
              <p className="text-gray-500 text-sm">Boundaries that work.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SuccessClient() {
  return (
    <main className="flex flex-col w-full min-h-screen bg-[#faf7f2]">
      <SuccessHero />
      <UpsellSection />
    </main>
  );
}
