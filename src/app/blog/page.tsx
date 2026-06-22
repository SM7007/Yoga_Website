"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { NewsletterCTA } from "@/components/blog/NewsletterCTA";
import { blogPosts } from "@/lib/api/blog";

export default function BlogPage() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? blogPosts : blogPosts.filter((p) => p.category === active);

  return (
    <>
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
                  <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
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
          </>
  );
}
