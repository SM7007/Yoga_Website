import React from "react";

const pillars = [
  {
    id: "logic-yoga",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2v-4M9 21H5a2 2 0 0 1-2-2v-4m0 0h18" />
      </svg>
    ),
    title: "Logic-Based Yoga",
    description:
      "Movements designed to counteract 'developer posture' and open the neural pathways restricted by long hours of deep work.",
  },
  {
    id: "cognitive-refactoring",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Cognitive Refactoring",
    description:
      "Mind-brain and technical function like garbage collection for the issue-causing daily loops of overthinking.",
  },
  {
    id: "uptime-management",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Uptime Management",
    description:
      "Ancient breath protocols that act as a reset button for your sympathetic nervous system during high stakes deployments.",
  },
];

export function AncientWisdom() {
  return (
    <section className="w-full flex justify-center bg-white py-20 md:py-28">
      <div className="w-full max-w-[1280px] px-4 sm:px-6 lg:px-12 flex flex-col items-center">
        {/* Heading */}
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
          Ancient wisdom. Modern problems.
        </h2>
        <p className="text-gray-500 text-base md:text-lg text-center max-w-xl mb-16">
          We translate the Yoga Sutras into a language that resonates with the analytics mind.
        </p>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
          {pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col bg-cream rounded-2xl p-8 hover:shadow-md transition-shadow duration-300 border border-cream-dark"
            >
              <div className="w-14 h-14 rounded-xl bg-brown/10 flex items-center justify-center text-brown mb-6 flex-shrink-0">
                {pillar.icon}
              </div>
              <h3 className="font-heading font-bold text-gray-900 text-lg mb-3">
                {pillar.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
