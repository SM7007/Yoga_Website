import Link from "next/link";
import React from "react";

export function AboutCTA() {
  return (
    <section className="w-full flex justify-center bg-cream py-20 md:py-28">
      <div className="w-full max-w-[1280px] px-6 md:px-12 flex flex-col items-center text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-5 max-w-xl">
          Start your journey to a calmer mind
        </h2>
        <p className="text-gray-500 text-base md:text-lg max-w-lg leading-relaxed mb-3">
          Download our exclusive &ldquo;Developer&apos;s Guide to Ancient Wisdom&rdquo; and
          learn 3 micro-practices you can do at your desk today.
        </p>
        <p className="text-brown font-medium text-sm mb-10">
          Start your stress-free life today
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/blog#guide"
            className="bg-brown hover:bg-brown-dark text-white px-8 py-3.5 rounded-full font-semibold transition-colors inline-flex items-center justify-center gap-2 text-sm"
          >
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
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Free Guide
          </Link>

          <Link
            href="/services"
            className="border-2 border-brown text-brown hover:bg-brown hover:text-white px-8 py-3.5 rounded-full font-semibold transition-colors inline-flex items-center justify-center gap-2 text-sm"
          >
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
