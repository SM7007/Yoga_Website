import React from "react";

export function YogaQuote() {
  return (
    <section className="w-full flex justify-center bg-cream-dark py-20 md:py-28">
      <div className="w-full max-w-[1280px] px-6 md:px-12 flex flex-col items-center text-center">
        {/* Decorative top line */}
        <div className="w-12 h-0.5 bg-brown mb-10 rounded-full" />

        <blockquote className="font-heading text-3xl md:text-5xl font-bold text-gray-900 italic max-w-3xl leading-tight mb-6">
          &ldquo;Yogas chitta vritti nirodhah&rdquo;
        </blockquote>

        <p className="text-gray-500 text-base md:text-lg max-w-md">
          Yoga is the resolution of the agitations of the mind.
        </p>

        {/* Decorative bottom line */}
        <div className="w-12 h-0.5 bg-brown mt-10 rounded-full" />
      </div>
    </section>
  );
}
