import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { NewsletterCTA } from "@/components/blog/NewsletterCTA";
import { blogPosts, getBlogPost } from "@/lib/api/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Prince Nandagopal – Yoga & Stress Reset`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <main className="flex min-h-screen flex-col items-center w-full bg-white">
      <article className="w-full max-w-[780px] px-6 md:px-10 py-12 mx-auto">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-8">
          <Link href="/blog" className="hover:text-brown transition-colors">
            {post.tag}
          </Link>
          <span>›</span>
          <span>{post.readTime}</span>
        </div>

        {/* Title */}
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-5">
          {post.title}
        </h1>
        <p className="text-gray-500 text-lg leading-relaxed mb-10">{post.intro}</p>

        {/* Hero image */}
        <div className="relative w-full aspect-[16/8] bg-gray-100 rounded-2xl overflow-hidden mb-12">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, 780px"
            className="object-cover"
          />
        </div>

        {/* Sanskrit quote */}
        {post.sanskrit && (
          <div className="text-center mb-10 border-y border-gray-100 py-8">
            <p className="font-heading text-brown text-2xl mb-1">{post.sanskrit.text}</p>
            <p className="text-xs text-gray-400 uppercase tracking-widest mb-4">
              {post.sanskrit.source}
            </p>
            <blockquote className="text-gray-700 text-lg italic leading-relaxed max-w-xl mx-auto">
              &ldquo;{post.sanskrit.translation}&rdquo;
            </blockquote>
          </div>
        )}

        {/* Sections, with CTA box inserted after the first section if present */}
        {post.sections.map((section, idx) => (
          <div key={section.heading}>
            <h2 className="font-heading text-2xl font-bold text-gray-900 mb-4">
              {section.heading}
            </h2>
            {section.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-gray-600 leading-relaxed ${i === section.paragraphs.length - 1 ? "mb-10" : "mb-5"
                  }`}
              >
                {p}
              </p>
            ))}

            {idx === 0 && post.ctaHeading && (
              <div className="bg-brown rounded-2xl px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-5 mb-12">
                <div>
                  <p className="font-heading font-bold text-white text-lg">{post.ctaHeading}</p>
                  <p className="text-white/70 text-sm mt-1">{post.ctaBody}</p>
                </div>
                <Link
                  href={post.ctaHref ?? "#"}
                  className="bg-white text-brown hover:bg-cream font-semibold text-sm px-6 py-3 rounded-full whitespace-nowrap transition-all hover:scale-105 active:scale-95"
                >
                  {post.ctaLabel}
                </Link>
              </div>
            )}
          </div>
        ))}

        {/* Feature cards */}
        {post.cards && post.cards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            {post.cards.map((card) => (
              <div key={card.title} className="bg-cream rounded-xl p-6 border border-cream-dark">
                <span className="text-2xl mb-3 block">{card.icon}</span>
                <h3 className="font-heading font-bold text-gray-900 text-base mb-2">
                  {card.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        )}

        {/* Practical tip */}
        {post.tip && (
          <div className="border-l-4 border-brown bg-brown/5 rounded-r-xl px-6 py-5 mb-16">
            <p className="text-brown font-bold text-sm uppercase tracking-wider mb-2">
              {post.tip.title}
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">{post.tip.body}</p>
          </div>
        )}
      </article>

      {/* Newsletter CTA */}
      <NewsletterCTA
        title="Stay centered in a noisy world."
        description="Join 4,000+ engineers receiving our weekly wellness prompts for the digital age."
        variant="compact"
      />
    </main>
  );
}