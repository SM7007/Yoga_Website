import Link from "next/link";
import React from "react";

export function AboutHero() {
  return (
    <section className="w-full flex justify-center bg-white">
      <div className="w-full max-w-[1280px] px-6 md:px-12 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
        {/* Left: Text */}
        <div className="flex-1 flex flex-col items-start">
          <span className="text-xs font-semibold text-brown uppercase tracking-widest mb-5 border border-brown/30 rounded-full px-4 py-1.5">
            The Digital Reset
          </span>

          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 max-w-lg">
            Your mind doesn&apos;t stop even after work?
          </h1>

          <p className="text-gray-500 text-base md:text-lg leading-relaxed mb-10 max-w-md">
            You close your laptop, but your brain keeps running. That&apos;s not
            normal. That&apos;s burnout.
          </p>

          <Link
            href="/contact#book"
            className="bg-brown hover:bg-brown-dark text-white px-8 py-3.5 rounded-full font-semibold transition-colors inline-flex items-center gap-2 text-sm"
          >
            Fix My Stress Now
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Right: Image placeholder + quote card */}
        <div className="flex-1 flex justify-center relative w-full max-w-[480px]">
          {/* Image placeholder */}
          <div className="w-full aspect-[4/5] max-w-[420px] bg-gray-900 rounded-2xl overflow-hidden flex items-center justify-center relative">
            {/* DROP YOUR HERO/MEDITATION IMAGE HERE */}
            {/* Replace this div with: <Image src="/images/about-hero.png" alt="Meditation" fill className="object-cover" /> */}
            <div className="flex flex-col items-center gap-3 text-gray-600 select-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span className="text-sm text-gray-500">Your image here</span>
            </div>
          </div>

          {/* Quote card overlay */}
          <div className="absolute bottom-6 left-0 bg-brown text-white rounded-xl px-5 py-4 shadow-lg max-w-[220px]">
            <p className="text-sm font-medium italic leading-snug">
              &ldquo;Your output is a reflection of your internal clarity.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
