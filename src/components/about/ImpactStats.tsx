import React from "react";

const stats = [
  {
    id: "engineers",
    value: "500+",
    label: "Engineers Guided",
  },
  {
    id: "stress",
    value: "40%",
    label: "Avg Stress Reduction",
  },
  {
    id: "teams",
    value: "12",
    label: "Team Partnerships",
  },
];

export function ImpactStats() {
  return (
    <section className="w-full flex justify-center bg-white py-20 md:py-28">
      <div className="w-full max-w-[1280px] px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-start gap-12 md:gap-20">
        {/* Left: Label */}
        <div className="flex-shrink-0 md:w-64">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Our Impact
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Measuring wellness with the same precision as your build metrics.
          </p>
        </div>

        {/* Right: Stats */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-10">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col">
              <span className="font-heading text-5xl md:text-6xl font-bold text-brown leading-none mb-3">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
