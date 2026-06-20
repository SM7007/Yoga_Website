import React from "react";
import Link from "next/link";

export function CallToAction() {
  return (
    <section className="w-full flex justify-center py-24 bg-[#fdfbf8]">
      <div className="w-full max-w-full px-8 flex flex-col items-center text-center">
        <h2 className="font-heading text-4xl font-bold mb-4 text-[#2c2621]">Start your stress-free life today</h2>
        <p className="text-gray-600 mb-10 max-w-lg">
          Join over 5,000 developers who have mastered their mental focus through our Digital Sanctuary methods.
        </p>
        <Link 
          href="/blog#guide" 
          className="bg-[#b26b24] hover:bg-[#8f551c] text-white px-8 py-3.5 rounded-full font-semibold transition-colors shadow-lg shadow-orange-900/10"
        >
          Download Free Guide
        </Link>
      </div>
    </section>
  );
}
