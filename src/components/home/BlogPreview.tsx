import React from "react";
import Image from "next/image";
import Link from "next/link";

const blogPosts = [
  {
    image: "/images/blog1.png",
    title: 'Why "Silent Code" is your new best friend',
    description: "Discover the power of working without background noise and how it affects your...",
  },
  {
    image: "/images/blog2.png",
    title: "The 20-20-20 Rule: More than just eyes",
    description: "A simple habit to reset your nervous system during intense sprint cycles.",
  },
  {
    image: "/images/blog3.png",
    title: "Cognitive Load vs. Mental Capacity",
    description: "Understanding the ceiling of your daily problem solving potential.",
  }
];

export function BlogPreview() {
  return (
    <section className="w-full flex justify-center py-20 bg-[#faf7f2]">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <h2 className="font-heading text-3xl font-bold mb-2 text-[#2c2621]">Insights for Professionals</h2>
            <p className="text-gray-600 text-sm">Latest research on tech burnout and recovery.</p>
          </div>
          <Link href="#blog" className="text-[#b26b24] font-medium hover:underline flex items-center gap-1 mt-4 sm:mt-0 text-sm">
            View all posts <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col h-full">
              <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-bold text-lg mb-3 text-[#2c2621] leading-tight">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow">{post.description}</p>
                <Link href={`#read-${index}`} className="text-[#b26b24] text-sm font-semibold hover:underline">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
