import React from "react";

const testimonials = [
  {
    name: "Amit K.",
    role: "Sr. Frontend Dev",
    text: "The 1-on-1 session changed how I view my evening shutdown. I actually sleep now without thinking about React hooks.",
    className: "md:w-[450px]"
  },
  {
    name: "Sarah L.",
    role: "Product Manager",
    text: "The 30-Day PDF guide is incredibly easy to follow. It fits right into my calendar without being another 'task'.",
    className: "md:w-[450px] md:ml-auto"
  },
  {
    name: "James P.",
    role: "Fullstack Engineer",
    text: "Finally, a wellness brand that doesn't feel fluffy. It's logical, evidence-based, and practical for someone in tech.",
    className: "md:w-[450px]"
  }
];

export function Community() {
  return (
    <section className="w-full flex justify-center py-20 bg-[#faf7f2]">
      <div className="w-full max-w-full px-8 flex flex-col items-center">
        <h2 className="font-heading text-3xl font-bold mb-16 text-[#2c2621]">What our community says</h2>
        
        <div className="w-full max-w-4xl flex flex-col gap-6">
          {testimonials.map((t, index) => (
            <div key={index} className={`bg-white p-8 rounded-2xl shadow-sm ${t.className}`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="font-bold text-[#2c2621]">{t.name}</span>
                <span className="text-gray-400 text-sm">{t.role}</span>
              </div>
              <p className="text-gray-700 text-sm leading-relaxed">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
