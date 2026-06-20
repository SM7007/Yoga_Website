import React from "react";
import Link from "next/link";

const plans = [
  {
    id: "free",
    name: "Free Guide",
    sub: "Essential foundations",
    price: "₹0",
    features: ["Cognitive Reset Handbook", "Weekly Serenity Newsletter", "Community Access (View Only)"],
    cta: "Download",
    href: "/blog#guide",
    highlight: false,
  },
  {
    id: "program",
    name: "30-Day Program",
    sub: "Guided focus transformation",
    price: "₹9",
    features: ["Full Meditation Library", "Digital Habit Tracking", "Exclusive Live Q&A"],
    cta: "Get Access",
    href: "#program",
    highlight: true,
    badge: "Most Popular",
  },
  {
    id: "session",
    name: "1-on-1 Session",
    sub: "Personalized deep work coach",
    price: "₹299",
    features: ["Private 60m Consultation", "Customized Wellness Roadmap", "Priority 24/7 Email Support"],
    cta: "Book Now",
    href: "/contact#book",
    highlight: false,
  },
];

function Check() {
  return (
    <svg className="w-4 h-4 text-brown flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export function PricingPlans() {
  return (
    <section className="w-full flex justify-center py-20 bg-[#f5f5f0]">
      <div className="w-full max-w-[1100px] px-6 md:px-10 flex flex-col items-center">
        <span className="text-xs font-bold uppercase tracking-widest text-brown border border-brown/30 rounded-full px-4 py-1.5 mb-6">
          Transform Your Focus
        </span>
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-gray-900 text-center mb-3">
          Choose how you want to fix your stress
        </h1>
        <p className="text-gray-500 mb-12 text-center">Start free. Go deeper. Or fix it completely.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {plans.map((p) => (
            <div
              key={p.id}
              className={`relative flex flex-col bg-white rounded-2xl p-8 transition-shadow duration-300 ${
                p.highlight ? "border-2 border-brown shadow-xl" : "border border-gray-200 hover:shadow-md"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-brown text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                  {p.badge}
                </span>
              )}
              <p className="font-heading font-bold text-xl text-gray-900">{p.name}</p>
              <p className="text-gray-400 text-sm mb-4">{p.sub}</p>
              <p className="font-heading text-5xl font-bold text-gray-900 mb-6">{p.price}</p>
              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                    <Check /> {f}
                  </li>
                ))}
              </ul>
              <Link
                href={p.href}
                className={`w-full text-center py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-105 active:scale-95 ${
                  p.highlight
                    ? "bg-brown hover:bg-brown-dark text-white"
                    : "border border-brown text-brown hover:bg-brown hover:text-white"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
