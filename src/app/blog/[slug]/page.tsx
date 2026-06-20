import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NewsletterCTA } from "@/components/NewsletterCTA";

export const metadata: Metadata = {
  title: "Blog | Prince Nandagopal – Yoga & Stress Reset",
  description: "Ancient wisdom meets modern performance. Read deep-focus articles for digital craftspeople.",
};

export default function BlogDetailPage() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-screen flex-col items-center w-full bg-white">
        <article className="w-full max-w-[780px] px-6 md:px-10 py-12 mx-auto">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-8">
            <Link href="/blog" className="hover:text-brown transition-colors">Cognitive Reset</Link>
            <span>›</span>
            <span>8 min read</span>
          </div>

          {/* Title */}
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5">
            The Silent Architecture of Deep Focus
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed mb-10">
            Your screen is a window, but your mind is the glass. When the glass is cluttered with the condensation of endless notifications, the view of your own potential vanishes. We must learn to wipe it clean.
          </p>

          {/* Hero image placeholder */}
          <div className="w-full aspect-[16/8] bg-gray-100 rounded-2xl overflow-hidden mb-12 flex items-center justify-center">
            {/* Replace with: <Image src="/images/blog-detail.jpg" alt="Deep Focus" fill className="object-cover" /> */}
            <div className="flex flex-col items-center gap-2 text-gray-400 select-none">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>
              </svg>
              <span className="text-xs">Your image here</span>
            </div>
          </div>

          {/* Sanskrit quote */}
          <div className="text-center mb-10 border-y border-gray-100 py-8">
            <p className="font-heading text-brown text-2xl mb-1">योगस्थः कुरु कर्माणि</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">Bhagavad Gita 2:48</p>
            <blockquote className="text-gray-700 text-lg italic leading-relaxed max-w-xl mx-auto">
              &ldquo;Perform your actions established in Yoga, abandoning attachment, and remaining balanced in success and failure.&rdquo;
            </blockquote>
          </div>

          {/* Section 1 */}
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">The Ancient Logic of Performance</h2>
          <p className="text-gray-600 leading-relaxed mb-5">
            The sutra suggests that productivity isn&apos;t about the speed of your typing or the number of tickets closed. It&apos;s about the state of being from which the action arises. For the digital craftsperson, being &apos;established in Yoga&apos; means maintaining a centered awareness even as the IDE compiles or the Slack thread explodes.
          </p>
          <p className="text-gray-600 leading-relaxed mb-10">
            When we detach from the immediate anxiety of &apos;shipping&apos;, we paradoxically ship better code. We move from reactive fire-fighting to proactive creation.
          </p>

          {/* CTA Box */}
          <div className="bg-brown rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-5 mb-12">
            <div>
              <p className="font-heading font-bold text-white text-lg">Ready for a mental clear-out?</p>
              <p className="text-white/70 text-sm mt-1">Get our signature 3-day detox reset program for free.</p>
            </div>
            <Link
              href="#guide"
              className="bg-white text-brown hover:bg-cream font-semibold text-sm px-6 py-3 rounded-full whitespace-nowrap transition-all hover:scale-105 active:scale-95"
            >
              Download free 30-day reset
            </Link>
          </div>

          {/* Section 2 */}
          <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">Real-life Connection: The Context Switch</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Consider the cognitive load of a context switch. It takes an average of 23 minutes to return to deep work after a single distraction. By applying ancient equanimity, we treat notifications not as demands for attention, but as data points to be processed at a scheduled time. This isn&apos;t just wellness, it&apos;s professional leverage.
          </p>

          {/* Two feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {[
              {
                icon: "🎯",
                title: "Focused Sprints",
                desc: "The modern version of Karma Yoga — action for the sake of the craft itself.",
              },
              {
                icon: "🔗",
                title: "Radical Detachment",
                desc: "Ending the day fully disconnecting to allow the brain's default mode network to repair.",
              },
            ].map((card) => (
              <div key={card.title} className="bg-cream rounded-xl p-6 border border-cream-dark">
                <span className="text-2xl mb-3 block">{card.icon}</span>
                <h3 className="font-heading font-bold text-gray-900 text-base mb-2">{card.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          {/* Practical tip */}
          <div className="border-l-4 border-brown bg-brown/5 rounded-r-xl px-6 py-5 mb-16">
            <p className="text-brown font-bold text-sm uppercase tracking-wider mb-2">💡 Practical Tip: The 90-Minute Sanctuary</p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Tomorrow morning, before checking email or logs, set a 90-minute timer. Put your phone in another room. Your only goal is to solve one hard problem. This is your sanctuary. Protect it ruthlessly.
            </p>
          </div>

        </article>

        {/* Newsletter CTA */}
        <NewsletterCTA
          title="Stay centered in a noisy world."
          description="Join 4,000+ engineers receiving our weekly wellness prompts for the digital age."
          variant="compact"
        />

      </main>
      <Footer />
    </>
  );
}
