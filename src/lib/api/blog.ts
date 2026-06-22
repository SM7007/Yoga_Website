export interface BlogPost {
  id: string;
  tag: string;
  tagColor: string;
  title: string;
  excerpt: string;
  category: "wisdom" | "modern";
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "focus-architecture",
    tag: "WISDOM",
    tagColor: "bg-amber-100 text-amber-700",
    title: "The Architecture of Focus: Reclaiming Attention through the Yoga Sutras",
    excerpt: "Exploring Patanjali's second sutra, 'Yogas Chitta Vritti Nirodhah', as a framework for managing digital distraction and cognitive load in the modern workspace.",
    category: "wisdom",
    image: "/images/ablog1.png",
  },
  {
    id: "digital-fasting",
    tag: "MODERN WELLNESS",
    tagColor: "bg-teal/10 text-teal",
    title: "Digital Fasting for the High-Performer: A Weekend Reset Guide",
    excerpt: "A step-by-step protocol to decouple your nervous system from the notification loop without losing professional momentum or personal connection.",
    category: "modern",
    image: "/images/ablog2.png",
  },
  {
    id: "karma-code",
    tag: "WISDOM",
    tagColor: "bg-amber-100 text-amber-700",
    title: "The Karma of Code: Intentional Creation in an Automated World",
    excerpt: "How the Bhagavad Gita's philosophy of detached action can transform your relationship with deadlines, bugs, and career milestones.",
    category: "wisdom",
    image: "/images/ablog3.png",
  },
  {
    id: "biohacking-being",
    tag: "MODERN WELLNESS",
    tagColor: "bg-teal/10 text-teal",
    title: "Biohacking vs. Being: Finding the Middle Path in Personal Growth",
    excerpt: "Deconstructing the urge to optimize every second of our lives and learning the radical wellness act of simply existing without a metric.",
    category: "modern",
    image: "/images/ablog4.png",
  },
];

export function getBlogPost(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id);
}

export function getBlogPostsByCategory(
  category: string
): BlogPost[] {
  if (category === "all") return blogPosts;
  return blogPosts.filter((post) => post.category === category);
}
