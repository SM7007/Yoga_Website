import Link from "next/link";
import React from "react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative w-full flex justify-center bg-gray-900 text-white min-h-[652px] items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Meditation background"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-60"
          priority
        />
      </div>

      <div className="w-full max-w-full px-8 py-20 flex flex-col items-center text-center relative z-10">
        <span className="text-sm uppercase tracking-widest font-semibold border border-white/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-sm">
          Designed for the craftsperson
        </span>

        <h1 className="font-heading text-5xl md:text-6xl font-bold max-w-3xl leading-tight mb-6">
          Your mind won&apos;t stop thinking? <span className="text-yellow-200">Fix it naturally.</span>
        </h1>

        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mb-10">
          Cognitive reset and stress relief specifically tailored for software professionals battling the mental load of high-performance coding.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/guide"
            className="bg-[#d29b59] hover:bg-[#c18a48] text-white px-8 py-3.5 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
          >
            Download Free Guide
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
          </Link>
          <Link
            href="/contact#book"
            className="border border-white hover:bg-white hover:text-gray-900 text-white px-8 py-3.5 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
          >
            Book 1-on-1 Session
          </Link>
        </div>
      </div>
    </section>
  );
}
