// src/lib/api/blog.ts

export interface BlogCard {
  icon: string;
  title: string;
  desc: string;
}

export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  id: string;                    // URL slug
  tag: string;                   // Category badge label
  tagColor: string;              // Tailwind color classes
  title: string;                 // Post title
  excerpt: string;                // Preview text (used on /blog listing)
  category: "wisdom" | "modern"; // Filter category
  image: string;                 // Cover image path
  readTime: string;              // e.g. "8 min read"

  // Detail page content
  intro: string;                 // Lede paragraph under the title
  sanskrit?: {
    text: string;                 // Devanagari script
    source: string;               // e.g. "Bhagavad Gita 2:48"
    translation: string;
  };
  sections: BlogSection[];
  cards?: BlogCard[];             // Two feature cards mid-article
  ctaHeading?: string;            // Mid-article CTA box heading
  ctaBody?: string;
  ctaLabel?: string;
  ctaHref?: string;
  tip?: {
    title: string;
    body: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    id: "focus-architecture",
    tag: "Cognitive Reset",
    tagColor: "bg-orange-100 text-orange-700",
    title: "The Silent Architecture of Deep Focus",
    excerpt:
      "Your screen is a window, but your mind is the glass. When the glass is cluttered with the condensation of endless notifications, the view of your own potential vanishes.",
    category: "wisdom",
    image: "/images/ablog1.png",
    readTime: "8 min read",
    intro:
      "Your screen is a window, but your mind is the glass. When the glass is cluttered with the condensation of endless notifications, the view of your own potential vanishes. We must learn to wipe it clean.",
    sanskrit: {
      text: "योगस्थः कुरु कर्माणि",
      source: "Bhagavad Gita 2:48",
      translation:
        "Perform your actions established in Yoga, abandoning attachment, and remaining balanced in success and failure.",
    },
    sections: [
      {
        heading: "The Ancient Logic of Performance",
        paragraphs: [
          "The sutra suggests that productivity isn't about the speed of your typing or the number of tickets closed. It's about the state of being from which the action arises. For the digital craftsperson, being 'established in Yoga' means maintaining a centered awareness even as the IDE compiles or the Slack thread explodes.",
          "When we detach from the immediate anxiety of 'shipping', we paradoxically ship better code. We move from reactive fire-fighting to proactive creation.",
        ],
      },
      {
        heading: "Real-life Connection: The Context Switch",
        paragraphs: [
          "Consider the cognitive load of a context switch. It takes an average of 23 minutes to return to deep work after a single distraction. By applying ancient equanimity, we treat notifications not as demands for attention, but as data points to be processed at a scheduled time. This isn't just wellness, it's professional leverage.",
        ],
      },
    ],
    cards: [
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
    ],
    ctaHeading: "Ready for a mental clear-out?",
    ctaBody: "Get our signature 3-day detox reset program for free.",
    ctaLabel: "Download free 30-day reset",
    ctaHref: "/guide",
    tip: {
      title: "💡 Practical Tip: The 90-Minute Sanctuary",
      body: "Tomorrow morning, before checking email or logs, set a 90-minute timer. Put your phone in another room. Your only goal is to solve one hard problem. This is your sanctuary. Protect it ruthlessly.",
    },
  },

  {
    id: "digital-fasting",
    tag: "Modern Wellness",
    tagColor: "bg-teal-100 text-teal-700",
    title: "Digital Fasting: A Protocol, Not a Punishment",
    excerpt:
      "Fasting was never about deprivation. It was about creating space. Applied to the digital realm, the same principle clears the static so signal can return.",
    category: "modern",
    image: "/images/ablog2.png",
    readTime: "6 min read",
    intro:
      "Fasting was never about deprivation. It was about creating space — physically, mentally, spiritually. Applied to the digital realm, the same principle holds: remove the constant influx, and what remains is clarity.",
    sections: [
      {
        heading: "Why Your Nervous System Can't Tell the Difference",
        paragraphs: [
          "Every ping, every red notification badge, every infinite scroll triggers the same low-grade stress response your ancestors reserved for genuine threats. Your nervous system doesn't distinguish between a tiger in the grass and a Slack mention — both flood you with cortisol.",
          "A digital fast isn't about willpower. It's about removing the stimulus so the system has a chance to downregulate. You're not fighting temptation; you're changing the environment so there's nothing to fight.",
        ],
      },
      {
        heading: "The 24-Hour Reset",
        paragraphs: [
          "Most people fail at digital fasting because they aim too high — a week, a month, total abstinence. Start instead with a single 24-hour window. Pick a day with no critical deadlines. Tell your team in advance. The goal isn't to prove discipline; it's to observe what happens when the noise stops.",
          "What most people report after their first 24 hours: irritability in the first six, restlessness in the next six, and then — almost without exception — a quiet that feels unfamiliar but good.",
        ],
      },
    ],
    cards: [
      {
        icon: "🌙",
        title: "The Evening Cutoff",
        desc: "No screens 90 minutes before sleep — the simplest fast with the biggest return.",
      },
      {
        icon: "📵",
        title: "One Day, Fully Off",
        desc: "A weekly 24-hour window with no notifications, no feeds, no exceptions.",
      },
    ],
    ctaHeading: "Try your first 24-hour fast.",
    ctaBody: "Our free guide walks you through exactly how to prepare and what to expect.",
    ctaLabel: "Get the digital fasting guide",
    ctaHref: "/guide",
    tip: {
      title: "💡 Practical Tip: The Notification Audit",
      body: "Open your phone's settings right now and turn off notifications for every app except calls and messages from people, not platforms. This single change removes most of the noise without requiring any discipline at all.",
    },
  },

  {
    id: "karma-code",
    tag: "Wisdom",
    tagColor: "bg-amber-100 text-amber-700",
    title: "Karma Code: What the Gita Teaches About Shipping Software",
    excerpt:
      "The Bhagavad Gita's central teaching on action without attachment to outcome maps almost perfectly onto the anxious, outcome-obsessed culture of modern software teams.",
    category: "wisdom",
    image: "/images/ablog3.png",
    readTime: "9 min read",
    intro:
      "The Bhagavad Gita's central teaching — act, but do not cling to the fruit of the action — sounds like ancient abstraction until you place it next to a sprint retro where everyone is quietly anxious about whether the feature 'performs.' The teaching isn't abstract at all. It's a working manual for craftspeople.",
    sanskrit: {
      text: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन",
      source: "Bhagavad Gita 2:47",
      translation:
        "You have a right to your actions, but never to the fruits of your actions.",
    },
    sections: [
      {
        heading: "Attachment to Outcome Is the Real Burnout Driver",
        paragraphs: [
          "Most engineers don't burn out from the work itself. They burn out from the gap between what they can control — the quality of their code, the care they bring to a review, the clarity of their communication — and what they can't: whether the feature lands well, whether leadership notices, whether the metric moves.",
          "Karma Yoga draws a hard line at that boundary. Your responsibility ends at right action. The outcome belongs to forces — markets, users, timing, luck — that were never yours to control in the first place.",
        ],
      },
      {
        heading: "What This Looks Like in a Standup",
        paragraphs: [
          "In practice, this isn't passivity. It's the opposite. Freed from anxious attachment to whether a PR gets praised or a launch goes viral, you can give the work itself your full, undivided attention. The code gets better precisely because you stop performing for the outcome and start working for the craft.",
        ],
      },
    ],
    cards: [
      {
        icon: "⚖️",
        title: "Detached Excellence",
        desc: "Doing the work fully, without bargaining with the result for your sense of worth.",
      },
      {
        icon: "🧘",
        title: "The Witness Mindset",
        desc: "Watching your own reactions to a bad sprint without being consumed by them.",
      },
    ],
    ctaHeading: "Bring this into your daily practice.",
    ctaBody: "Join the 9-day program built specifically for engineers and builders.",
    ctaLabel: "Explore the 9-day program",
    ctaHref: "/nine-plan",
    tip: {
      title: "💡 Practical Tip: The Post-Ship Pause",
      body: "The next time you ship something, resist the urge to immediately check metrics, comments, or reactions. Wait one hour. Use it to do one small thing well — answer an email, tidy your desk. Let the craft, not the outcome, be the last thing you touched.",
    },
  },

  {
    id: "biohacking-being",
    tag: "Modern Wellness",
    tagColor: "bg-teal-100 text-teal-700",
    title: "Biohacking Being: Where Optimization Meets Stillness",
    excerpt:
      "The biohacking movement chases marginal gains through data and devices. Yoga offers a different kind of optimization — one measured not in metrics, but in presence.",
    category: "modern",
    image: "/images/ablog4.png",
    readTime: "7 min read",
    intro:
      "The biohacking movement has given engineers a new vocabulary for self-improvement: HRV scores, sleep stages, supplement stacks. It's a useful vocabulary. But it can also become another performance metric to obsess over — another dashboard to anxiously refresh. Yoga offers a different axis of optimization entirely: not how much you can measure, but how present you can become.",
    sections: [
      {
        heading: "The Limits of the Quantified Self",
        paragraphs: [
          "Tracking your sleep, heart rate variability, and recovery scores can genuinely help — until the tracking itself becomes a source of stress. There's a particular kind of anxiety unique to high-performers: checking your wearable in the morning and feeling your mood shift based on a number generated overnight.",
          "The ancient practitioners had no devices, yet they developed precise, repeatable methods for regulating the nervous system using nothing but breath and attention. Their data was internal — and arguably more reliable, because it couldn't be gamed or obsessed over the way a dashboard can.",
        ],
      },
      {
        heading: "Combining the Two: Felt Sense Over Pure Data",
        paragraphs: [
          "This isn't an argument against tracking — it's an argument for balance. Use your data to notice patterns. Use your breath practice to actually feel the state you're in, rather than waiting for an app to tell you. The two together are more powerful than either alone: objective signal, paired with subjective awareness.",
        ],
      },
    ],
    cards: [
      {
        icon: "🫁",
        title: "Breath as Baseline",
        desc: "A five-minute breathing practice that recalibrates your nervous system faster than any supplement.",
      },
      {
        icon: "📊",
        title: "Data as Mirror, Not Master",
        desc: "Using metrics to confirm what you already feel, not to dictate how you should feel.",
      },
    ],
    ctaHeading: "Optimize the part the wearable can't measure.",
    ctaBody: "Book a 1-on-1 session to build a practice tailored to your nervous system.",
    ctaLabel: "Book your session",
    ctaHref: "/contact#book",
    tip: {
      title: "💡 Practical Tip: The Pre-Standup Breath Reset",
      body: "Before your next standup or high-stakes meeting, take 90 seconds for box breathing: inhale 4 counts, hold 4, exhale 4, hold 4. Repeat six times. No app required — just a baseline reset you carry with you everywhere.",
    },
  },
];

export function getBlogPost(id: string): BlogPost | undefined {
  return blogPosts.find((post) => post.id === id);
}

export function getBlogPostsByCategory(category: "all" | "wisdom" | "modern") {
  if (category === "all") return blogPosts;
  return blogPosts.filter((post) => post.category === category);
}