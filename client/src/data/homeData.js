export const navLinks = [
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const trustedBrands = [
  "Benaze Pharma",
  "UISPPL Electricals",
  "IG Equipment",
  "GoSuperValue",
  "Legal Samadhaan",
  "VayuPure",
  "Silvermax",
  "Tiara Consultancy",
];

export const growthStats = [
  { value: "200+", label: "Businesses Empowered" },
  { value: "4.9/5", label: "Average Client Rating" },
  { value: "15K+", label: "Profiles & Leads Processed" },
  { value: "3.8x", label: "Avg. Campaign ROI" },
];

export const capabilityRows = [
  [
    "Website Design & Development",
    "SEO & Organic Growth",
    "Performance Marketing",
    "Social Media Marketing",
    "Brand Identity",
    "Content Strategy",
    "Paid Media Campaigns",
    "Conversion Optimization",
  ],
  [
    "React & Next.js",
    "Shopify E-Commerce",
    "Google Search Ads",
    "Meta Ads",
    "LinkedIn Growth",
    "WhatsApp Automation",
    "Email Workflows",
    "Technical SEO",
  ],
  [
    "Google Analytics 4",
    "Tag Manager",
    "Node.js & APIs",
    "CRM Integrations",
    "Landing Page Funnels",
    "UI/UX Systems",
    "Lead Nurturing",
    "Analytics Dashboards",
  ],
];

export const featuredProjects = [
  {
    id: "benaze-pharma",
    client: "Benaze Pharma",
    category: "E-Commerce & Automation",
    title: "High-converting digital storefront with automated OTP checkout & invoicing.",
    summary:
      "Re-engineered the online ordering journey with Next.js and Shopify to eliminate friction and accelerate repeat B2C orders.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    metrics: [
      { value: "2.6x", label: "Checkout Speed" },
      { value: "45%", label: "Higher Conversions" },
      { value: "100%", label: "Automated Invoicing" },
    ],
    tags: ["Next.js", "Shopify", "UI/UX", "Automation"],
    featured: true,
    slug: "/projects/benaze-pharma",
  },
  {
    id: "uisppl-catalog",
    client: "UISPPL",
    category: "B2B Web Platform & SEO",
    title: "Multi-vendor industrial catalog built to capture high-intent search demand.",
    summary:
      "Structured product architecture, rich SEO schemas, and rapid inquiry routing across major electrical brands.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    metrics: [
      { value: "3.2x", label: "Organic Impressions" },
      { value: "60%", label: "Faster Lead Capture" },
    ],
    tags: ["MERN Stack", "Technical SEO", "B2B"],
    featured: false,
    slug: "/projects/uisppl",
  },
  {
    id: "ig-equipment",
    client: "IG Equipment",
    category: "Brand Web & Social Sync",
    title: "Modern industrial web presence connected with live social proof.",
    summary:
      "Unified brand storytelling, live Instagram Reels integration, and instant lead notification pipelines.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80",
    metrics: [
      { value: "42%", label: "Lower Bounce Rate" },
      { value: "3x", label: "Qualified Inquiries" },
    ],
    tags: ["Frontend", "Meta API", "Lead Gen"],
    featured: false,
    slug: "/projects/ig-equipment",
  },
];

export const servicePillars = [
  {
    number: "01",
    title: "Web & Digital Products",
    slug: "/services/web-development",
    tagline: "Fast, conversion-ready websites engineered to turn visitors into pipeline.",
    items: [
      "Custom Website Design & UI/UX",
      "React, Next.js & Full-Stack Apps",
      "Shopify & E-Commerce Storefronts",
      "High-Converting Landing Pages",
      "Speed & Core Web Vitals Optimization",
    ],
    badges: ["React", "Next.js", "Shopify", "Tailwind", "Node.js"],
  },
  {
    number: "02",
    title: "Performance & SEO Growth",
    slug: "/services/performance-marketing",
    tagline: "Predictable acquisition systems powered by search intent and paid media.",
    items: [
      "Technical & On-Page SEO",
      "Google Search & Meta Ad Campaigns",
      "Lead Generation Funnels",
      "Conversion Rate Optimization (CRO)",
      "Analytics & Attribution Tracking",
    ],
    badges: ["Google Ads", "Meta Ads", "GA4", "SEO", "CRO"],
  },
  {
    number: "03",
    title: "Brand, Content & Social",
    slug: "/services/social-media-marketing",
    tagline: "Distinctive brand presence and content engines that build lasting trust.",
    items: [
      "Brand Positioning & Visual Systems",
      "Social Media Management & Reels",
      "Content Strategy & Copywriting",
      "LinkedIn Thought Leadership",
      "Retention & Email Campaigns",
    ],
    badges: ["Branding", "Reels", "LinkedIn", "Copywriting", "Email"],
  },
];