import React from "react";

export function WhyIStarted() {
  return (
    <section className="w-full flex justify-center bg-cream py-20 md:py-28">
      <div className="w-full max-w-[1280px] px-6 md:px-12 flex flex-col items-center">
        {/* Heading */}
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 text-center mb-14">
          Why I started this
        </h2>

        <div className="flex flex-col md:flex-row items-start gap-12 w-full">
          {/* Left: Founder image placeholder */}
          <div className="flex-shrink-0 w-full md:w-[320px]">
            <div className="w-full aspect-[4/5] bg-gray-800 rounded-2xl overflow-hidden flex items-center justify-center">
              {/* DROP YOUR FOUNDER PORTRAIT IMAGE HERE */}
              {/* Replace this div with: <Image src="/images/founder.png" alt="Prince Nandagopal" fill className="object-cover" /> */}
              <div className="flex flex-col items-center gap-3 text-gray-500 select-none">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="text-sm">Founder photo here</span>
              </div>
            </div>
          </div>

          {/* Right: Story text */}
          <div className="flex-1 flex flex-col justify-center">
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-5">
              Years spent debugging complex architectures taught me something fundamental: a fragmented mind cannot produce elegant solutions. I lived the 80-hour weeks, the constant cognitive load, and the persistent hum of burnout.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
              I found yoga not as an escape, but as a framework. Like clean code, the Yoga Sutras provide a logic for the internal state. I started The Sanctuary to give my fellow engineers the tools I wish I had — practical, non-dogmatic protocols for nervous system regulation.
            </p>

            {/* Attribution */}
            <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
              <div className="w-10 h-10 rounded-full bg-brown flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                PN
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Prince Nandagopal</p>
                <p className="text-gray-500 text-xs">Founder, The Sanctuary</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
