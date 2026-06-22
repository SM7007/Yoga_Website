"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";

/* ─────────────────────────────────────────
   Icons
───────────────────────────────────────── */
function CheckIcon() {
  return (
    <svg className="w-4 h-4 text-[#b26b24] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

const FeatureIcons = {
  Brain: (
    <svg className="w-5 h-5 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m1.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  Pulse: (
    <svg className="w-5 h-5 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  Plant: (
    <svg className="w-5 h-5 text-[#b26b24]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
    </svg>
  ),
  Quote: (
    <svg className="w-5 h-5 text-[#b26b24]" fill="currentColor" viewBox="0 0 24 24">
      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
    </svg>
  )
};

/* ─────────────────────────────────────────
   SECTION 1 – Hero
───────────────────────────────────────── */
function SessionHero() {
  return (
    <section className="w-full bg-white pt-20 pb-16 flex justify-center">
      <div className="w-full max-w-[1100px] px-6 md:px-10 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        {/* Left copy */}
        <div className="flex flex-col gap-6">
          <span className="inline-flex items-center bg-[#fdf4e9] text-[#b26b24] text-xs font-bold px-3 py-1 rounded-full w-fit">
            1-On-1 Mentorship
          </span>

          <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-[#1c1410] leading-tight">
            Reconnect with your<br />
            <span className="text-[#b26b24]">Creative Flow</span>
          </h1>

          <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-[400px]">
            Specifically designed for software architects and digital creators. A 60-minute cognitive reset to navigate burnout and rediscover technical mastery without the fatigue.
          </p>

          <div className="flex items-center gap-4 mt-2">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                  <div className="w-full h-full bg-gray-300" />
                </div>
              ))}
            </div>
            <span className="text-xs text-gray-500 font-medium">+400 Crafters booked this month</span>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative flex justify-end">
          <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#78cdc7]">
            <div className="absolute inset-0 flex items-end justify-center">
              <Image src="/images/299guide.png" alt="Mentorship Session" fill sizes="(max-width: 768px) 100vw, 400px" className="object-cover" />
            </div>
          </div>
          
          {/* Floating Quote Badge */}
          <div className="absolute -bottom-6 -left-6 bg-[#e8c99a] p-5 rounded-xl shadow-lg max-w-[200px]">
            <div className="mb-2 w-4 h-4 opacity-70">
              {FeatureIcons.Quote}
            </div>
            <p className="text-[#1c1410] font-medium text-sm italic">
              "The most productive state is a calm mind."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SECTION 2 – What happens
───────────────────────────────────────── */
function ProcessSection() {
  return (
    <section className="w-full bg-white py-16 flex justify-center">
      <div className="w-full max-w-[1100px] px-6 md:px-10 flex flex-col gap-10">
        <div className="max-w-[700px]">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1c1410] mb-3">
            What happens in the session?
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            We move beyond generic advice. We tackle the specific neurological and environmental stressors unique to high-stakes development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div className="w-10 h-10 rounded-full bg-[#fdf4e9] flex items-center justify-center">
              {FeatureIcons.Brain}
            </div>
            <h3 className="font-heading font-bold text-lg text-[#1c1410]">Cognitive Unloading</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Map out bottlenecks and decision fatigue. We clear the mental cache to make room for architectural clarity.</p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div className="w-10 h-10 rounded-full bg-[#fdf4e9] flex items-center justify-center">
              {FeatureIcons.Pulse}
            </div>
            <h3 className="font-heading font-bold text-lg text-[#1c1410]">Burnout Triage</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Identify early warning signs of developer burnout and implement immediate physiological reset protocols.</p>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col gap-4">
            <div className="w-10 h-10 rounded-full bg-[#fdf4e9] flex items-center justify-center">
              {FeatureIcons.Plant}
            </div>
            <h3 className="font-heading font-bold text-lg text-[#1c1410]">Sustainable Flow</h3>
            <p className="text-gray-500 text-sm leading-relaxed">Design a daily ritual that balances high-intensity deep work with neuro-restorative practices.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SECTION 3 – Booking Widget
───────────────────────────────────────── */
function BookingSection() {
  const [currentMonth, setCurrentMonth] = useState(() => {
    const d = new Date();
    d.setDate(1);
    return d;
  });
  
  const [selectedDate, setSelectedDate] = useState<Date | null>(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  });
  const [selectedTime, setSelectedTime] = useState<string | null>("02:00 PM");

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const prevMonth = () => {
    const now = new Date();
    // Don't go to past months
    if (currentMonth.getFullYear() === now.getFullYear() && currentMonth.getMonth() <= now.getMonth()) return;
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay(); // 0=Sun, 1=Mon

  // Monday = 0, Sunday = 6
  const firstDay = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;

  const daysInMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const daysInPrevMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth() - 1);

  const dates = [];
  // Previous month padding
  for (let i = startOffset - 1; i >= 0; i--) {
    dates.push({
      date: new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, daysInPrevMonth - i),
      disabled: true,
      currentMonth: false,
    });
  }
  // Current month
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = 1; i <= daysInMonth; i++) {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), i);
    dates.push({
      date: d,
      disabled: d < today,
      currentMonth: true,
    });
  }
  // Next month padding
  const remaining = 7 - (dates.length % 7);
  if (remaining < 7) {
    for (let i = 1; i <= remaining; i++) {
      dates.push({
        date: new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, i),
        disabled: true,
        currentMonth: false,
      });
    }
  }

  const times = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM"];
  
  const isSameDate = (d1: Date, d2: Date) => 
    d1.getFullYear() === d2.getFullYear() && 
    d1.getMonth() === d2.getMonth() && 
    d1.getDate() === d2.getDate();

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <section className="w-full bg-[#faf7f2] py-20 flex justify-center px-4 md:px-8">
      <div className="w-full max-w-[1000px] bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Details */}
        <div className="w-full md:w-1/3 bg-white p-6 md:p-10 flex flex-col gap-6 md:border-r border-gray-100">
          <div className="w-12 h-12 rounded-full bg-gray-900 overflow-hidden flex-shrink-0" />
          
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">Prince Nandagopal</p>
            <h2 className="font-heading text-2xl font-bold text-[#1c1410]">1-on-1 Focus Session</h2>
            <div className="flex items-center gap-2 mt-2 text-gray-500 text-sm">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>60 min</span>
            </div>
          </div>

          <p className="text-gray-600 text-sm leading-relaxed mt-2">
            A private video call to dive deep into your workflow and mental well-being.
          </p>

          <ul className="flex flex-col gap-3 mt-2">
            <li className="flex items-start gap-3 text-sm text-gray-700 font-medium">
              <CheckIcon /> Personalized Wellness Audit
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-700 font-medium">
              <CheckIcon /> Deep Work Ritual Design
            </li>
            <li className="flex items-start gap-3 text-sm text-gray-700 font-medium">
              <CheckIcon /> Recorded Session for Review
            </li>
          </ul>
        </div>

        {/* Right Side: Calendar */}
        <div className="w-full md:w-2/3 p-6 md:p-10 flex flex-col gap-6 md:gap-8">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-lg text-[#1c1410]">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <div className="flex gap-2">
              <button 
                onClick={prevMonth}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition active:scale-95"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextMonth}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition active:scale-95"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          {/* Calendar Grid - Fully Responsive */}
          <div className="w-full">
            <div className="grid grid-cols-7 gap-1 md:gap-2 mb-4">
              {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map(day => (
                <div key={day} className="text-center text-[10px] font-bold text-gray-400">{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-2 gap-x-1 md:gap-2">
              {dates.map((d, i) => {
                const isSelected = selectedDate && isSameDate(d.date, selectedDate);
                return (
                  <div key={i} className="flex justify-center">
                    <button
                      disabled={d.disabled}
                      onClick={() => !d.disabled && setSelectedDate(d.date)}
                      className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm transition-all ${
                        d.disabled || !d.currentMonth ? "text-gray-300 cursor-not-allowed font-normal" :
                        isSelected ? "bg-[#b26b24] text-white font-bold shadow-md" :
                        "text-[#1c1410] hover:bg-gray-100 font-medium"
                      }`}
                    >
                      {d.date.getDate()}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="h-px w-full bg-gray-100 my-2" />

          {/* Time Slots */}
          <div>
            <p className="text-sm font-bold text-[#1c1410] mb-4">
              {selectedDate ? `Available Slots for ${selectedDate.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'short' })}` : "Select a date"}
            </p>
            <div className="flex flex-wrap gap-2 md:gap-3">
              {times.map(t => (
                <button
                  key={t}
                  disabled={!selectedDate}
                  onClick={() => setSelectedTime(t)}
                  className={`px-4 md:px-6 py-2.5 rounded-lg text-sm font-medium transition-all border flex-1 sm:flex-none whitespace-nowrap ${
                    !selectedDate ? "opacity-50 cursor-not-allowed border-gray-200" :
                    selectedTime === t
                      ? "border-[#b26b24] bg-[#fdf4e9] text-[#b26b24]"
                      : "border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Checkout Button */}
          <button 
            disabled={!selectedDate || !selectedTime}
            className="w-full bg-[#b26b24] hover:bg-[#8f551c] text-white font-bold py-4 rounded-xl transition-all duration-200 mt-2 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Book Session {selectedDate && selectedTime ? `on ${selectedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short'})} at ${selectedTime}` : ''}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────
   SECTION 4 – Testimonials
───────────────────────────────────────── */
function Testimonials() {
  return (
    <section className="w-full bg-white py-16 flex justify-center px-4">
      <div className="w-full max-w-[1100px] flex flex-col items-center gap-10">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1c1410]">
          Words from the Craft
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className="bg-[#f5f2ec] rounded-2xl p-8 flex flex-col gap-6">
            <p className="text-[#1c1410] text-sm leading-relaxed italic">
              "As a Senior Architect, my head was constantly spinning with dependencies. This session didn't just 'relax' me; it gave me a protocol to keep my mind as clean as my code. Truly essential for high-level work."
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-[#e8c99a] flex items-center justify-center text-[#b26b24] font-bold text-sm flex-shrink-0">
                DK
              </div>
              <div>
                <p className="font-bold text-sm text-[#1c1410]">David Kessler</p>
                <p className="text-gray-500 text-xs">Principal Cloud Architect</p>
              </div>
            </div>
          </div>

          <div className="bg-[#f5f2ec] rounded-2xl p-8 flex flex-col gap-6">
            <p className="text-[#1c1410] text-sm leading-relaxed italic">
              "The asymmetric scheduling approach we designed changed my life. I'm actually finishing work by 5 PM now."
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-[#e8c99a] flex items-center justify-center text-[#b26b24] font-bold text-sm flex-shrink-0">
                ER
              </div>
              <div>
                <p className="font-bold text-sm text-[#1c1410]">Elena Rossi</p>
                <p className="text-gray-500 text-xs">Lead Product Designer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SessionClient() {
  return (
    <>
            <main className="flex flex-col w-full bg-white">
        <SessionHero />
        <ProcessSection />
        <BookingSection />
        <Testimonials />
      </main>
          </>
  );
}
