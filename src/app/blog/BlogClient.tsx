"use client";

import Link from "next/link";
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NewsletterCTA } from "@/components/NewsletterCTA";

const posts = [
  {
    id: "focus-architecture",
    tag: "WISDOM",
    tagColor: "bg-amber-100 text-amber-700",
    title: "The Architecture of Focus: Reclaiming Attention through the Yoga Sutras",
    excerpt: "Exploring Patanjali's second sutra, 'Yogas Chitta Vritti Nirodhah', as a framework for managing digital distraction and cognitive load in the modern workspace.",
    category: "wisdom",
  },
  {
    id: "digital-fasting",
    tag: "MODERN WELLNESS",
    tagColor: "bg-teal/10 text-teal",
    title: "Digital Fasting for the High-Performer: A Weekend Reset Guide",
    excerpt: "A step-by-step protocol to decouple your nervous system from the notification loop without losing professional momentum or personal connection.",
    category: "modern",
  },
  {
    id: "karma-code",
    tag: "WISDOM",
    tagColor: "bg-amber-100 text-amber-700",
    title: "The Karma of Code: Intentional Creation in an Automated World",
    excerpt: "How the Bhagavad Gita's philosophy of detached action can transform your relationship with deadlines, bugs, and career milestones.",
    category: "wisdom",
  },
  {
    id: "biohacking-being",
    tag: "MODERN WELLNESS",
    tagColor: "bg-teal/10 text-teal",
    title: "Biohacking vs. Being: Finding the Middle Path in Personal Growth",
    excerpt: "Deconstructing the urge to optimize every second of our lives and learning the radical wellness act of simply existing without a metric.",
    category: "modern",
  },
];

export default function BlogClient() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center w-full bg-white">

        {/* Header */}
        <section className="w-full flex justify-center pt-16 pb-6 bg-white">
          <div className="w-full max-w-[1100px] px-6 md:px-10">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 mb-4">Wisdom Library</h1>
            <p className="text-gray-500 max-w-2xl leading-relaxed">
              A curated collection of ancient insights and modern practices designed for the digital soul seeking clarity in a noisy world.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="w-full flex justify-center pb-10 bg-white">
          <div className="w-full max-w-[1100px] px-6 md:px-10 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { key: "all", label: "All" },
                { key: "wisdom", label: "Wisdom (Yoga Sutras & Gita)" },
                { key: "modern", label: "Modern Wellness" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActive(tab.key)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    active === tab.key ? "bg-brown text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="flex items-center gap-2 text-xs text-gray-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-brown animate-pulse" />
              New wisdom weekly
            </span>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="w-full flex justify-center pb-20 bg-white">
          <div className="w-full max-w-[1100px] px-6 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((post) => (
              <article key={post.id} className="flex flex-col group cursor-pointer">
                <div className="w-full aspect-[16/9] bg-gray-100 rounded-2xl overflow-hidden mb-5 flex items-center justify-center relative">
                  {/* Replace div below with <Image src={`/images/${post.id}.jpg`} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" /> */}
                  <div className="flex flex-col items-center gap-2 text-gray-400 select-none">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                    </svg>
                    <span className="text-xs">Your image here</span>
                  </div>
                  <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full ${post.tagColor}`}>
                    {post.tag}
                  </span>
                </div>
                <h2 className="font-heading font-bold text-gray-900 text-lg leading-snug mb-2 group-hover:text-brown transition-colors duration-200">
                  {post.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{post.excerpt}</p>
                <Link href={`/blog/${post.id}`} className="text-brown text-sm font-semibold inline-flex items-center gap-1 hover:gap-2 transition-all duration-200">
                  Read more →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Newsletter CTA */}
        <NewsletterCTA
          title="Deepen Your Journey"
          description="Join 15,000+ digital craftspeople receiving our Sunday morning dispatch of wisdom, practices, and perspectives."
          variant="standard"
        />

      </main>
      <Footer />
    </>
  );
}
