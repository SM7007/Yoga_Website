import React from "react";
import Link from "next/link";

export function RecoveryPaths() {
  return (
    <section className="w-full flex justify-center py-20 bg-white">
      <div className="w-full max-w-full px-8 flex flex-col items-center">
        <h2 className="font-heading text-4xl font-bold mb-4 text-[#2c2621]">Guided Recovery Paths</h2>
        <p className="text-gray-600 mb-16">Flexible options to start your wellness journey today.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full max-w-5xl items-start">
          {/* Free Tier */}
          <div className="bg-[#faf7f2] rounded-3xl p-8 border border-transparent hover:border-[#e2d5c4] transition-all">
            <h3 className="text-lg font-semibold text-gray-500 mb-2">Free Guide</h3>
            <div className="text-4xl font-bold mb-6 text-[#2c2621]">₹0</div>
            
            <ul className="space-y-4 mb-8 text-sm text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> 5-min Morning Routine
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Digital Detox Checklist
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Sleep Hygiene for Devs
              </li>
            </ul>
            
            <Link href="/blog#guide" className="block w-full py-3 px-4 bg-gray-200 hover:bg-gray-300 text-gray-800 text-center font-semibold rounded-full transition-colors">
              Get Started
            </Link>
          </div>

          {/* Most Popular Tier */}
          <div className="bg-white rounded-3xl p-8 shadow-[0_20px_50px_rgb(0,0,0,0.08)] border-2 border-[#b26b24] relative z-10">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#b26b24] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap">
              Most Popular
            </div>
            <h3 className="text-lg font-semibold text-gray-500 mb-2">30-Day PDF</h3>
            <div className="text-4xl font-bold mb-6 text-[#2c2621]">₹9</div>
            
            <ul className="space-y-4 mb-8 text-sm text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Complete Mental Framework
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Daily Practice Calendar
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Weekly Audio Meditations
              </li>
            </ul>
            
            <Link href="/services" className="block w-full py-3 px-4 bg-[#b26b24] hover:bg-[#8f551c] text-white text-center font-semibold rounded-full transition-colors shadow-lg shadow-orange-900/20">
              Buy Guide
            </Link>
          </div>

          {/* 1-on-1 Tier */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 hover:border-[#e2d5c4] transition-all md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold text-gray-500 mb-2">1-on-1 Session</h3>
            <div className="text-4xl font-bold mb-6 text-[#2c2621]">₹299</div>
            
            <ul className="space-y-4 mb-8 text-sm text-gray-700">
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Personalized Assessment
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Custom Wellness Roadmap
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#b26b24]">✓</span> Live Q&A and Breathwork
              </li>
            </ul>
            
            <Link href="/contact#book" className="block w-full py-3 px-4 bg-white border-2 border-[#b26b24] text-[#b26b24] hover:bg-[#b26b24] hover:text-white text-center font-semibold rounded-full transition-colors">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
