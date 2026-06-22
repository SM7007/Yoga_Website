# Yoga Website - Comprehensive Project Analysis

**Date:** 2026-06-22  
**Project:** Prince Nandagopal's Yoga & Stress Reset Website  
**Status:** In Development  
**Built with:** Next.js 16.2.7 (Turbopack)

---

## 1. PROJECT OVERVIEW

A professional wellness website for Prince Nandagopal offering yoga, stress management, and cognitive reset programs tailored for digital professionals (developers, designers, engineers).

**Target Audience:** Tech professionals battling burnout and cognitive fatigue  
**Primary Value Proposition:** Non-dogmatic, practical yoga protocols for mental clarity and nervous system regulation

---

## 2. TECHNOLOGY STACK

### Core Framework
- **Next.js:** 16.2.7 (Turbopack for fast builds)
- **React:** 19.2.4 (Server & Client Components)
- **TypeScript:** 5.x (Full type safety)
- **Node.js Target:** ES2017

### Styling & Design
- **Tailwind CSS:** 3.4.17 (Utility-first CSS)
- **CSS:** globals.css (custom variables)
- **PostCSS:** 8.4.31 (CSS processing)
- **AutoPrefixer:** 10.4.16 (Browser compatibility)

### Fonts
- **Google Fonts:** Inter (body text) + Outfit (headings)
- **Variables:** `--font-inter`, `--font-outfit`

### Development Tools
- **ESLint:** 9.x
- **TypeScript Compiler:** Strict mode enabled
- **Path Aliases:** `@/*` → `./src/*`

---

## 3. PROJECT STRUCTURE

```
src/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout (Navbar + Footer wrapper)
│   ├── globals.css               # Global styles
│   ├── about/page.tsx            # About page
│   ├── blog/
│   │   ├── page.tsx              # Blog listing (sorted by category)
│   │   └── [slug]/page.tsx       # Dynamic blog post detail page
│   ├── services/page.tsx         # Services/pricing page
│   ├── contact/page.tsx          # Contact form page
│   ├── guide/
│   │   ├── page.tsx              # Free guide page
│   │   └── GuideClient.tsx       # Guide component (client-side)
│   ├── nine-plan/
│   │   ├── page.tsx              # 9-day program page
│   │   ├── NinePlanClient.tsx    # Program component
│   │   └── success/
│   │       ├── page.tsx          # Success confirmation page
│   │       └── SuccessClient.tsx # Success component
│   └── 299-plan/
│       ├── page.tsx              # $299 mentorship program page
│       └── Booking299Client.tsx  # Booking component + calendar
│
├── components/                   # Reusable UI components
│   ├── shared/
│   │   ├── Navbar.tsx            # Navigation bar
│   │   └── Footer.tsx            # Footer with social links
│   ├── home/
│   │   ├── Hero.tsx              # Hero section
│   │   ├── BlogPreview.tsx       # Blog preview cards
│   │   ├── RecoveryPaths.tsx     # Service paths section
│   │   ├── DigitalStrain.tsx     # Problem highlighting
│   │   ├── CallToAction.tsx      # CTA section
│   │   └── Community.tsx         # Community section
│   ├── about/
│   │   ├── AboutHero.tsx         # About hero image + text
│   │   ├── WhyIStarted.tsx       # Founder story
│   │   ├── YogaQuote.tsx         # Philosophy/quote section
│   │   ├── AncientWisdom.tsx     # Yoga principles section
│   │   ├── ImpactStats.tsx       # Statistics cards
│   │   └── AboutCTA.tsx          # About CTA
│   ├── services/
│   │   ├── PricingPlans.tsx      # 3 pricing tier cards
│   │   ├── JourneySteps.tsx      # Journey/process steps
│   │   └── ServicesCTA.tsx       # Services CTA
│   ├── contact/
│   │   ├── ContactForm.tsx       # Email/contact form
│   │   └── ContactSidebar.tsx    # Contact info + details
│   └── blog/
│       └── NewsletterCTA.tsx     # Newsletter subscription CTA
│
├── lib/
│   └── api/
│       └── blog.ts               # Blog data API + utilities
│
└── public/
    └── images/
        ├── hero.png              # Hero section background
        ├── abouthero.png         # About page hero
        ├── founder.png           # Prince Nandagopal portrait
        ├── 299guide.png          # $299 mentorship visual
        ├── ablog1-4.png          # Blog post cover images
        └── blog1-3.png           # Blog preview images
```

---

## 4. PAGES & ROUTES

### Public Routes

| Route | File | Purpose | Status |
|-------|------|---------|--------|
| `/` | `app/page.tsx` | Homepage with hero, blog preview, CTA | ✅ Live |
| `/about` | `app/about/page.tsx` | Founder story, mission, philosophy | ✅ Live |
| `/services` | `app/services/page.tsx` | Pricing tiers, journey steps | ✅ Live |
| `/blog` | `app/blog/page.tsx` | Blog listing with category filters | ✅ Live |
| `/blog/[slug]` | `app/blog/[slug]/page.tsx` | Individual blog post detail | ✅ Live |
| `/contact` | `app/contact/page.tsx` | Contact form + contact details | ✅ Live |
| `/guide` | `app/guide/page.tsx` | Free downloadable guide | ✅ Live |
| `/nine-plan` | `app/nine-plan/page.tsx` | 9-day program details | ✅ Live |
| `/nine-plan/success` | `app/nine-plan/success/page.tsx` | Success/confirmation page | ✅ Live |
| `/299-plan` | `app/299-plan/page.tsx` | $299 1-on-1 mentorship booking | ✅ Live |

---

## 5. DATA MODELS & API

### Blog Post Data Structure
**File:** `src/lib/api/blog.ts`

```typescript
interface BlogPost {
  id: string;                    // URL slug
  tag: string;                   // Category badge label
  tagColor: string;              // Tailwind color classes
  title: string;                 // Post title
  excerpt: string;               // Preview text
  category: "wisdom" | "modern"; // Filter category
  image: string;                 // Cover image path
}
```

**Current Blog Posts (4 posts):**
1. `focus-architecture` - Yoga Sutras + digital distraction
2. `digital-fasting` - Digital detox protocol
3. `karma-code` - Bhagavad Gita philosophy for coding
4. `biohacking-being` - Balance optimization with existence

**API Functions:**
- `getBlogPost(id)` - Fetch single post by ID
- `getBlogPostsByCategory(category)` - Filter posts by category
- `blogPosts` - Full array of all posts

---

## 6. COMPONENT ARCHITECTURE

### Component Hierarchy

```
RootLayout
├── Navbar (shared)
├── Page-specific components
│   ├── Hero sections
│   ├── Content sections
│   └── CTA sections
└── Footer (shared)
```

### Shared Components
- **Navbar.tsx** - Responsive navigation with menu
- **Footer.tsx** - Footer with social links & company info

### Page-Specific Components
- **Home:** Hero, BlogPreview, RecoveryPaths, DigitalStrain, CallToAction, Community
- **About:** AboutHero, WhyIStarted, YogaQuote, AncientWisdom, ImpactStats, AboutCTA
- **Services:** PricingPlans, JourneySteps, ServicesCTA
- **Contact:** ContactForm, ContactSidebar
- **Blog:** NewsletterCTA

### Client vs Server Components
- **Server Components (default):** Pages and data-fetching layouts
- **Client Components (`"use client"`):** Interactive elements (forms, state, filters)

---

## 7. STYLING SYSTEM

### Color Palette (Tailwind Extended)

| Variable | Hex | Use Case |
|----------|-----|----------|
| `brown` | #b26b24 | Primary brand color, CTAs |
| `brown-dark` | #8f551c | Hover states |
| `teal` | #224b51 | Secondary accent |
| `cream` | #faf7f2 | Light backgrounds |
| `gray-*` | Tailwind defaults | Text, borders |

### Typography
- **Body:** `font-sans` (Inter)
- **Headings:** `font-heading` (Outfit)
- **Font loading:** Google Fonts with CSS variables

### Layout Patterns
- **Container:** `max-w-[1100px]` or `max-w-[1280px]` centered
- **Spacing:** Consistent `px-6 md:px-10` horizontal padding
- **Grid system:** Responsive grids (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`)

### Image Optimization
- **Strategy:** Next.js `Image` component with `fill` + responsive `sizes`
- **Example sizes:** `"(max-width: 768px) 100vw, 50vw"`
- **Object fit:** `object-cover` for consistent aspect ratios

---

## 8. FEATURES & FUNCTIONALITY

### Interactive Elements
1. **Blog Filter:** Category-based filtering (All / Wisdom / Modern Wellness)
2. **Calendar Widget:** $299 plan booking calendar (dynamic month selection)
3. **Contact Form:** Email submission form with validation
4. **Newsletter CTA:** Email subscription inputs

### Call-to-Actions
- "Download Free Guide" → `/guide`
- "Book 1-on-1 Session" → `/contact#book`
- "Fix My Stress Now" → `/contact#book`
- "Start Your Journey" → pricing/booking pages

### Services Offered
1. **Free Guide:** Digital wellness resource (PDF downloadable)
2. **9-Day Program:** $X entry-level program
3. **$299 Mentorship:** 1-on-1 coaching with booking calendar

---

## 9. TECHNICAL IMPLEMENTATION DETAILS

### Page Structure Pattern
```typescript
// Server Component (metadata, data)
export const metadata: Metadata = { title, description };

// Client Component (page.tsx uses HomeClient or inline "use client")
export default function PageName() {
  return (
    <main className="flex min-h-screen flex-col items-center w-full">
      {/* components */}
    </main>
  );
}
```

### Responsive Design
- **Breakpoints:** Tailwind defaults (sm: 640px, md: 768px, lg: 1024px)
- **Mobile-first:** Base styles for mobile, `md:` overrides for desktop
- **Common pattern:** `grid-cols-1 md:grid-cols-2 gap-8`

### Image Handling
- **Source:** `/public/images/` directory
- **Sizes:** Blog images ~350-400px, Hero images full-width (100vw)
- **Performance:** All images have `sizes` prop for responsive loading

### Forms
- **Contact Form:** HTML form with validation feedback
- **Newsletter:** Simple email input
- **Booking:** Calendar picker for date selection

---

## 10. DEVELOPMENT NOTES

### Recent Changes (Current Session)
1. **Fixed Turbopack bundler error:** Removed separate `*Client.tsx` wrapper files, moved code into page.tsx with `"use client"`
2. **Fixed image warnings:** Added `sizes` prop to all `Image` components with `fill`
3. **Created centralized blog API:** Extracted hardcoded data to `lib/api/blog.ts`
4. **Applied consistent image mappings:** Each blog post has explicit image property

### Known Issues & Patterns
- **Page structure:** Some pages use inline `"use client"` in page.tsx, others use separate client components (HomeClient, GuideClient, etc.) - should be unified
- **Form integration:** Contact form and booking calendar are UI-only (no backend integration yet)
- **Blog posts:** Only 4 posts hardcoded (can be easily scaled to fetch from CMS/database)
- **Newsletter:** CTA component exists but backend integration pending

### Code Quality
- **TypeScript:** Strict mode enabled, full type coverage
- **ESLint:** Configured with Next.js rules
- **No external UI libraries:** Pure Tailwind CSS (no shadcn/ui, MUI, etc.)
- **Total Lines:** ~75 TSX/TS files

---

## 11. FILE SIZE & METRICS

| Metric | Value |
|--------|-------|
| Total Source Files | 39 TSX/TS |
| Component Files | 22 |
| Page Files | 10 |
| Public Images | 11 |
| Total Code Lines | ~1,500-2,000 (estimated) |
| Build Tool | Turbopack (Next.js 16) |

---

## 12. NEXT STEPS & RECOMMENDATIONS

### High Priority
1. **Backend Integration:** Connect contact form & booking calendar to email/database
2. **Blog CMS:** Replace hardcoded `blogPosts` array with database or headless CMS
3. **Unify Page Pattern:** All pages should either use inline `"use client"` or use client component consistently
4. **Newsletter Integration:** Wire up newsletter CTA to email service (Mailchimp, ConvertKit)

### Medium Priority
1. **Dynamic Blog Detail:** Generate `[slug]` page dynamically from blog data
2. **SEO Optimization:** Add og:image, structured data, robots.txt
3. **Analytics:** Add Google Analytics or similar
4. **A/B Testing:** Add analytics for CTA conversion rates

### Nice-to-Have
1. **Dark mode:** Implement theme toggle
2. **Internationalization:** Support multiple languages
3. **Performance:** Image optimization, lazy loading
4. **Accessibility:** Enhanced ARIA labels, keyboard navigation tests

---

## 13. DEPLOYMENT NOTES

### Build Command
```bash
npm run build
```

### Start Development
```bash
npm run dev
```

### Environment Variables
Currently none required (static site)

### Deployment Platform Compatibility
- Vercel (native Next.js support) - **RECOMMENDED**
- Netlify (with adapter configuration)
- Self-hosted Node.js server

---

## 14. QUICK REFERENCE - KEY FILES

| File | Purpose | Lines |
|------|---------|-------|
| `src/app/layout.tsx` | Root layout wrapper | 40 |
| `src/lib/api/blog.ts` | Blog data + utilities | 50+ |
| `src/components/shared/Navbar.tsx` | Navigation | ~80 |
| `src/components/shared/Footer.tsx` | Footer | ~60 |
| `tailwind.config.ts` | Tailwind configuration | 32 |
| `tsconfig.json` | TypeScript configuration | 35 |
| `package.json` | Dependencies | 27 |

---

## 15. SUMMARY FOR AI ASSISTANT

**When analyzing/modifying this project:**

✅ **DO:**
- Use centralized `lib/api/blog.ts` for blog data
- Add `sizes` prop to all `Image` components with `fill`
- Mark interactive pages with `"use client"`
- Use Tailwind color variables (brown, teal, cream)
- Follow existing responsive pattern: `grid-cols-1 md:grid-cols-2`
- Store images in `/public/images/` with descriptive names

❌ **DON'T:**
- Create separate `*Client.tsx` wrapper files (use inline `"use client"`)
- Add external UI libraries without justification
- Hardcode data (use `lib/api/` pattern)
- Forget `sizes` prop on responsive images
- Use absolute pixel values instead of Tailwind classes

**Type-Safe Patterns:**
```typescript
// Blog posts use this type
interface BlogPost {
  id: string;
  tag: string;
  tagColor: string;
  title: string;
  excerpt: string;
  category: "wisdom" | "modern";
  image: string;
}
```

---

**Last Updated:** 2026-06-22  
**Document Version:** 1.0  
**Maintained By:** Claude AI Assistant
