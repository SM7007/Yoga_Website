import React from "react";

const painPoints = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#b26b24]">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    ),
    title: "Overthinking at night",
    description: "Closing the laptop doesn't close the tabs in your mind. Break the loop of midnight logic puzzles."
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#b26b24]">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
    ),
    title: "Work stress & burnout",
    description: "Deadlines shouldn't cost you your peace. Learn to manage the intense cycles of software delivery."
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#b26b24]">
        <circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>
      </svg>
    ),
    title: "Lack of focus",
    description: "Context switching is the enemy of deep work. Reclaim your ability to stay in the flow state longer."
  }
];

export function DigitalStrain() {
  return (
    <section className="w-full flex justify-center py-20 bg-[#faf7f2]">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h2 className="font-heading text-4xl font-bold mb-16 text-[#2c2621]">The Digital Strain</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {painPoints.map((item, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] min-h-[220px] flex flex-col">
              <div className="mb-6 p-3 bg-[#fdfaf6] w-fit rounded-xl">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#2c2621]">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
