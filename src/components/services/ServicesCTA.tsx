import React from "react";
import Link from "next/link";

export function ServicesCTA() {
  return (
    <section className="w-full flex justify-center py-12 bg-[#f5f5f0]">
      <div className="w-full max-w-[1100px] px-6 md:px-10">
        <div className="bg-brown/10 border border-brown/20 rounded-3xl px-8 py-14 flex flex-col items-center text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Not sure where to start?
          </h2>
          <p className="text-gray-500 max-w-md mb-8 text-sm leading-relaxed">
            Begin with our free foundational guide and see how just 5 minutes a day can transform your workflow.
          </p>
          <Link
            href="/blog#guide"
            className="bg-brown hover:bg-brown-dark text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Download Free Guide
          </Link>
        </div>
      </div>
    </section>
  );
}
