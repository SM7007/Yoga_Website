"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────
   Tiny helper components
───────────────────────────────────────── */
function Check({ gold = false }: { gold?: boolean }) {
  return (
    <svg
      className={`w-4 h-4 flex-shrink-0 mt-0.5 ${gold ? "text-[#b26b24]" : "text-[#b26b24]"}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 003 10.5c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286z" />
    </svg>
  );
}

/* ─────────────────────────────────────────
   Countdown Timer (fake urgency — "Only Few Days")
───────────────────────────────────────── */
function CountdownBadge() {
  const [time, setTime] = useState({ h: 11, m: 47, s: 33 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="inline-flex items-center gap-2 bg-[#fff3e0] text-[#b26b24] text-xs font-semibold rounded-full px-4 py-1.5 border border-[#b26b24]/20">
      <span className="w-1.5 h-1.5 rounded-full bg-[#b26b24] animate-pulse" />
      Only Few Days: ₹9 → ₹99 soon &nbsp;|&nbsp; {pad(time.h)}:{pad(time.m)}:{pad(time.s)}
    </div>
  );
}

/* ─────────────────────────────────────────
   SECTION 1 – Hero
───────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="w-full bg-[#faf7f2] pt-10 pb-12 flex justify-center">
      <div className="w-full max-w-[1100px] px-6 md:px-10 grid md:grid-cols-2 gap-10 md:gap-14 items-center">
        {/* Left copy */}
        <div className="flex flex-col gap-5">
          {/* Limited badge */}
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b26b24] uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-[#b26b24] animate-pulse" />
            Limited Time Offer
          </span>

          <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1c1410] leading-tight">
            Your brain won&apos;t stop <br className="hidden sm:block" />
            even after work?<br />
            <span className="text-[#b26b24]">Fix it in 30 days.</span>
          </h1>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-lg">
            Stop the burnout cycle. This curated PDF guide provides daily
            micro-actions designed specifically for software craftsmen to
            reclaim their mental energy and creative spark.
          </p>

          {/* Price */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Special Price</span>
            <span className="font-heading text-5xl font-extrabold text-[#1c1410]">₹9</span>
          </div>

          {/* CTA Button */}
          <Link
            href="/nine-plan/success"
            className="inline-flex items-center justify-center bg-[#b26b24] hover:bg-[#8f551c] text-white font-bold text-base rounded-lg px-8 py-4 transition-all duration-200 hover:scale-105 active:scale-95 shadow-md"
            id="hero-cta-btn"
          >
            Unlock Full 30-Day System for ₹9
          </Link>

          {/* Trust row */}
          <div className="flex items-center gap-2 text-[11px] text-gray-400 font-medium">
            <ShieldIcon />
            <span>SECURE PAYMENT</span>
            <span className="text-gray-300">•</span>
            <span>PDF DOWNLOAD</span>
            <span className="text-gray-300">•</span>
            <span>LIFETIME ACCESS</span>
          </div>

          {/* Countdown */}
          <div className="mt-1">
            <CountdownBadge />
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
   SECTION 2 – Pain Point
───────────────────────────────────────── */
function PainSection() {
  return (
    <section className="w-full bg-white py-16 flex justify-center">
      <div className="w-full max-w-[700px] px-6 text-center flex flex-col items-center gap-4">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1c1410]">
          Why you still feel stressed even after trying everything?
        </h2>
        <p className="text-gray-500 text-sm md:text-base">
          Because you are fixing symptoms, not the system.
        </p>
        <div className="h-px w-16 bg-[#b26b24]/30 my-2" />
        <p className="font-heading text-xl md:text-2xl font-bold text-[#1c1410]">
          This 30-day framework fixes the root.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SECTION 3 – What's Inside
───────────────────────────────────────── */
const insideItems = [
  {
    icon: (
      <svg className="w-7 h-7 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: "30-Day Roadmap",
    desc: "Structured daily prompts that take less than 5 minutes to complete but provide hours of clarity.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m1.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: "Focus Frameworks",
    desc: "Proven techniques for deep work and avoiding the 'tab-switching' fatigue common in day workflows.",
  },
  {
    icon: (
      <svg className="w-7 h-7 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Digital Detox Exercises",
    desc: "Curated routines to help you disconnect after work and improve sleep quality significantly.",
  },
];

function InsideSection() {
  return (
    <section className="w-full bg-[#f5f2ec] py-16 flex justify-center">
      <div className="w-full max-w-[1100px] px-6 md:px-10 flex flex-col items-center gap-10">
        <div className="text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1c1410] mb-2">
            What&apos;s Inside Your PDF?
          </h2>
          <p className="text-gray-500 text-sm">
            A structured roadmap to mental clarity, delivered in a minimalist, distraction-free format.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {insideItems.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-3"
            >
              <div className="w-12 h-12 rounded-xl bg-[#fdf4e9] flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="font-heading font-bold text-lg text-[#1c1410]">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SECTION 4 – Free vs Full comparison
───────────────────────────────────────── */
function ComparisonSection() {
  return (
    <section className="w-full bg-white py-16 flex justify-center">
      <div className="w-full max-w-[700px] px-6 flex flex-col items-center gap-8">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1c1410]">
          Free Guide vs Full System
        </h2>

        <div className="w-full grid grid-cols-2 gap-5">
          {/* Free */}
          <div className="border border-gray-200 rounded-2xl p-6 flex flex-col gap-4">
            <div className="text-center mb-1">
              <p className="font-heading font-bold text-lg text-gray-800">Free</p>
              <p className="text-2xl font-extrabold text-gray-400 font-heading">(₹0)</p>
            </div>
            <ul className="flex flex-col gap-3">
              {["3-day reset", "Basic clarity"].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-500">
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Paid */}
          <div className="relative border-2 border-[#b26b24] rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#b26b24] text-white text-[10px] font-bold px-4 py-1 rounded-full uppercase tracking-widest whitespace-nowrap">
              Recommended
            </span>
            <div className="text-center mb-1">
              <p className="font-heading font-bold text-lg text-[#1c1410]">Paid</p>
              <p className="text-2xl font-extrabold text-[#b26b24] font-heading">(₹9)</p>
            </div>
            <ul className="flex flex-col gap-3">
              {[
                "30-day structured plan",
                "Sleep + detox routines",
                "Long-term transformation",
                "Deep work system",
              ].map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                  <Check gold />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SECTION 5 – Testimonials
───────────────────────────────────────── */
const testimonials = [
  {
    initials: "AK",
    name: "Arjun Kapoor",
    role: "Software Engineer @ Sprout",
    quote:
      "\"The best fix I've ever spent. The morning routine framework alone completely changed how I approach my sprints.\"",
  },
  {
    initials: "SP",
    name: "Sarah P.",
    role: "UX Designer",
    quote:
      "\"Honestly, a wellness guide that doesn't feel like fluff. It's concise, powerful, and actually works for a busy schedule.\"",
  },
];

function TestimonialsSection() {
  return (
    <section className="w-full bg-[#7c4e1a] py-16 flex justify-center">
      <div className="w-full max-w-[1100px] px-6 md:px-10 flex flex-col items-center gap-10">
        <div className="text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-1">
            What Others Are Saying
          </h2>
          <p className="text-[#e8c99a] text-sm">Trusted by 10,000+ professionals</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-[#6b4118] rounded-2xl p-7 flex flex-col gap-4 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <p className="text-white/90 text-sm leading-relaxed italic">{t.quote}</p>
              <div className="flex items-center gap-3 mt-auto">
                <div className="w-10 h-10 rounded-full bg-[#b26b24] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-[#e8c99a] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA inside testimonials section */}
        <Link
          href="/nine-plan/success"
          id="testimonial-cta-btn"
          className="mt-2 inline-flex items-center justify-center bg-white text-[#b26b24] font-bold text-sm rounded-full px-10 py-3.5 transition-all duration-200 hover:bg-[#fdf4e9] hover:scale-105 active:scale-95 shadow-lg"
        >
          Start Your 30-Day Reset for ₹9
        </Link>
      </div>
    </section>
  );
}



/* ─────────────────────────────────────────
   Page assembly (no Navbar/Footer — standalone sales page)
───────────────────────────────────────── */
export default function NinePlanClient() {
  return (
    <main className="flex flex-col w-full">
      <HeroSection />
      <PainSection />
      <InsideSection />
      <ComparisonSection />
      <TestimonialsSection />
    </main>
  );
}
