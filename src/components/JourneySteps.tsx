import React from "react";

const steps = [
  { id: "knowledge", label: "Knowledge", sub: "Free Guide basics", icon: "📚" },
  { id: "practice", label: "Practice", sub: "30-Day Program habit", icon: "🧘", active: true },
  { id: "mastery", label: "Mastery", sub: "Personalized sessions", icon: "🏆" },
];

export function JourneySteps() {
  return (
    <section className="w-full flex justify-center py-20 bg-white">
      <div className="w-full max-w-[1100px] px-6 md:px-10 flex flex-col items-center">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 text-center mb-14">
          Your Journey to Mastery
        </h2>
        <div className="flex flex-col md:flex-row items-center gap-0 w-full max-w-2xl">
          {steps.map((s, i) => (
            <div key={s.id} className="flex flex-col md:flex-row items-center flex-1">
              <div className="flex flex-col items-center text-center px-8">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-all ${
                    s.active
                      ? "bg-brown text-white shadow-lg scale-110"
                      : "bg-cream text-gray-500 border border-gray-200"
                  }`}
                >
                  {s.icon}
                </div>
                <p className="font-semibold text-gray-900 text-sm">{s.label}</p>
                <p className="text-gray-400 text-xs mt-1">{s.sub}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block flex-1 h-px bg-gray-200 mx-2" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
