"use client";

import React, { useState } from "react";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    supportType: "General Inquiry",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
      setIsSubmitted(true);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full">
      {!isSubmitted ? (
        <>
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-8">Send a Message</h2>
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {/* Name + Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brown focus:ring-2 focus:ring-brown/20 transition-all bg-gray-50 text-gray-800"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brown focus:ring-2 focus:ring-brown/20 transition-all bg-gray-50 text-gray-800"
                />
              </div>
            </div>

            {/* Support type */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">How Can We Support You?</label>
              <div className="relative">
                <select
                  name="supportType"
                  value={formData.supportType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 focus:outline-none focus:border-brown focus:ring-2 focus:ring-brown/20 transition-all bg-gray-50 appearance-none cursor-pointer"
                >
                  <option>General Inquiry</option>
                  <option>1-on-1 Session Booking</option>
                  <option>30-Day Program</option>
                  <option>Corporate Workshop</option>
                  <option>Media & Press</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your digital journey..."
                className="px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-brown focus:ring-2 focus:ring-brown/20 transition-all bg-gray-50 text-gray-800 resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brown hover:bg-brown-dark text-white py-4 rounded-full font-semibold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-sm"
            >
              Send Message
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </form>
        </>
      ) : (
        <div className="bg-cream rounded-3xl p-8 border border-cream-dark text-center flex flex-col items-center py-12 transition-all">
          <div className="w-16 h-16 rounded-full bg-brown/10 flex items-center justify-center text-brown mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-3">Message Sent!</h2>
          <p className="text-gray-500 text-sm max-w-sm mb-6 leading-relaxed">
            Thank you, <span className="font-semibold text-gray-800">{formData.name}</span>. We&apos;ve received your request regarding <span className="font-medium text-brown">{formData.supportType}</span> and will get back to you shortly.
          </p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ name: "", email: "", supportType: "General Inquiry", message: "" });
            }}
            className="text-brown hover:text-brown-dark text-sm font-semibold underline"
          >
            Send another message
          </button>
        </div>
      )}
    </div>
  );
}
