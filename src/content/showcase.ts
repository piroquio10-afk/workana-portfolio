/**
 * Visual project showcase.
 *
 * Each entry's media lives in /public/work/<slug>.{webm,mp4,webp}. The clips were made from the
 * original walkthrough GIFs: cropped to the screen, upscaled, colour-graded and re-encoded
 * (WebM/MP4 ≈ 85% smaller than the GIFs). The site then presents them in its own device frame.
 *
 * Titles and descriptions describe what each recording shows — no client names, results or
 * links are implied. Add `link` only with a real, public URL.
 *
 * To add a project: drop <slug>.webm/.mp4/.webp into /public/work and append an entry below.
 */
export interface ShowcaseItem {
  slug: string;
  title: string;
  category: string;
  /** One-line hook shown on the card. */
  tagline: string;
  description: string;
  features: string[];
  tags: string[];
  /** Intrinsic size of the clip, used to reserve space and avoid layout shift. */
  width: number;
  height: number;
  /** Accent colours sampled from the design, used for the card's glow and border light. */
  accent: [string, string];
  frame: "browser" | "app" | "email" | "dashboard";
  link?: string;
}

export const showcase: ShowcaseItem[] = [
  {
    slug: "freelance-dashboard",
    title: "Freelancer Workspace Dashboard",
    category: "Web App · Dashboard",
    tagline: "A dark-mode command centre for freelancers to track income and find work.",
    description:
      "A dashboard for a freelance marketplace that brings earnings, opportunities and conversations into one view. Income and wallet cards sit beside a feed of suggested projects with proposed budgets and timelines, while a messages panel and a plan widget keep the day's work within reach.",
    features: [
      "Monthly income and wallet balance cards",
      "Suggested projects with budget and suggested time",
      "Latest-messages inbox with avatars",
      "Plan type widget and skill-matched project tags",
      "Collapsible icon sidebar and global project search",
    ],
    tags: ["Dashboard", "Dark UI", "Data widgets", "Responsive"],
    width: 768,
    height: 520,
    accent: ["#7c6cf5", "#f5c04a"],
    frame: "dashboard",
  },
  {
    slug: "fashion-store",
    title: "Fashion E-commerce Storefront",
    category: "E-commerce · Website",
    tagline: "A clean, conversion-focused online store for women's fashion.",
    description:
      "A responsive storefront built around a seasonal campaign. A promotional hero leads into a featured-product grid with quick actions, followed by sale banners, a new-arrivals carousel, a partner-brands strip, newsletter signup and a full footer with accepted payment methods.",
    features: [
      "Campaign hero with sale call-to-action",
      "Featured products with quick-view, wishlist and cart actions",
      "Promotional banners and new-arrivals carousel",
      "Brand strip, newsletter signup and payment badges",
    ],
    tags: ["E-commerce", "Product catalogue", "Responsive UI"],
    width: 820,
    height: 544,
    accent: ["#ff7a6b", "#7fd3f5"],
    frame: "browser",
  },
  {
    slug: "saas-landing",
    title: "Product Marketing Landing Page",
    category: "SaaS · Landing page",
    tagline: "A bold launch page that sells a library of ready-made website components.",
    description:
      "A marketing site for a UI component kit. A dark, angled hero with layered page previews introduces the product, then flows into feature highlights, a showcase of component cards (profiles, reviews, checkout and integrations) and a bright call-to-action band designed to convert.",
    features: [
      "Angled dark hero with layered live-page previews",
      "Feature highlights with headline figures",
      "Component gallery: profile, review, checkout and integration cards",
      "High-contrast call-to-action section",
    ],
    tags: ["Landing page", "SaaS", "Marketing", "Design system"],
    width: 712,
    height: 472,
    accent: ["#2f7bff", "#7fd3f5"],
    frame: "browser",
  },
  {
    slug: "job-app",
    title: "Job Search Mobile App",
    category: "Mobile App · UI/UX",
    tagline: "A friendly mobile experience for discovering and applying to jobs.",
    description:
      "A job-matching app designed for speed and clarity. A personalised home screen surfaces hot jobs and recommendations, an onboarding screen sets expectations in a single glance, and a filterable list of available roles lets candidates compare companies, locations and work types before saving.",
    features: [
      "Personalised home with greeting, search and hot-job cards",
      "Recommended roles with salary previews",
      "One-screen onboarding with clear call-to-action",
      "Filterable listings with role, location and work-type tags",
    ],
    tags: ["Mobile UI", "UX", "Onboarding", "Listings"],
    width: 764,
    height: 520,
    accent: ["#1fc28e", "#5fe0d0"],
    frame: "app",
  },
  {
    slug: "fashion-landing",
    title: "Fashion Brand Landing Page",
    category: "E-commerce · Landing page",
    tagline: "An editorial, image-led landing page for a fashion label.",
    description:
      "A landing page with a magazine feel. A split hero pairs a bold headline with a striking campaign image, then leads into collection banners, a trending-products grid with prices and ratings, a client testimonial and service highlights — built to keep the brand front and centre.",
    features: [
      "Split hero with headline and shop call-to-action",
      "Collection and lookbook banners",
      "Trending products with ratings and pricing",
      "Testimonial and service highlights",
    ],
    tags: ["Landing page", "Fashion", "Editorial layout"],
    width: 768,
    height: 520,
    accent: ["#7d8cf5", "#ff7a6b"],
    frame: "browser",
  },
  {
    slug: "email-template",
    title: "Responsive Marketing Email",
    category: "Email · HTML template",
    tagline: "A product newsletter that renders cleanly in every inbox.",
    description:
      "A responsive HTML email template for product announcements. A full-bleed image header with a single call-to-action is followed by a three-up product grid with prices and buy buttons, an editorial article list and a social and contact footer — with a “view online” fallback for clients that block images.",
    features: [
      "Image header with headline and call-to-action",
      "Three-column product cards with pricing",
      "Editorial article list with read-more links",
      "Social links, contact details and view-online fallback",
    ],
    tags: ["HTML email", "Responsive", "Cross-client"],
    width: 904,
    height: 608,
    accent: ["#4fb3e8", "#ff4f6d"],
    frame: "email",
  },
  {
    slug: "corporate-site",
    title: "Corporate Business Website",
    category: "Corporate · Website",
    tagline: "A structured company site with clear paths to services and contact.",
    description:
      "A multi-section business website organised around three colour-coded pillars — company, services and clients — with a news & events column, a showcase gallery and a contact form, all reachable from a single top navigation.",
    features: [
      "Colour-coded company, services and clients panels",
      "News and events feed",
      "Showcase gallery",
      "Contact form and full site navigation",
    ],
    tags: ["Corporate", "Content layout", "Contact form"],
    width: 768,
    height: 520,
    accent: ["#f59e0b", "#3f8fd6"],
    frame: "browser",
  },
];
