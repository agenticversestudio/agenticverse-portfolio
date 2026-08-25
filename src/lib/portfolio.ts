export type PortfolioCategory = 'software' | 'automation' | 'ai' | 'website' | 'social-media';

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  timeline: string;
  categories: PortfolioCategory[];
  tagline: string;
  coverImage?: string;
  problem: string;
  solution: string;
  whatWeBuilt: { title: string; description: string }[];
  results: { metric: string; value: string }[];
  tech: string[];
  liveUrl?: string;
  featured: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'hotel-royal-palace',
    title: 'Hotel Royal Palace',
    client: 'Hotel Royal Palace, Bargarh',
    industry: 'Hospitality',
    timeline: '2025–2026',
    categories: ['software', 'website'],
    tagline: 'Full production website + direct booking engine + Razorpay + WhatsApp OTP for a real 3-star hotel.',
    problem: 'Hotel Royal Palace in Bargarh, Odisha had over 1,000 JustDial reviews but zero direct online booking capability. Every online guest booked through MakeMyTrip or Goibibo, incurring 15–25% commission fees.',
    solution: 'Built a full-stack website and direct booking engine from scratch — Node.js REST API, MySQL database, Razorpay payment gateway, WhatsApp OTP verification, PDF booking vouchers, and a simple admin panel for the hotel owner.',
    whatWeBuilt: [
      { title: 'Direct Booking Engine', description: 'Real-time room availability calendar, date pickers, room selection, and guest detail forms.' },
      { title: 'Razorpay Payment Gateway', description: 'Transaction-safe payment flow with instant confirmation and automated receipt generation.' },
      { title: 'WhatsApp OTP & Vouchers', description: 'Guest phone verification via WhatsApp OTP + automatic PDF booking voucher delivery.' },
      { title: 'Owner Admin Panel', description: 'Simple, secure management panel for room rates, reservations, and daily occupancy reports.' },
    ],
    results: [
      { metric: 'Live Website', value: 'thehotelroyalpalace.com' },
      { metric: 'MakeMyTrip Reviews', value: '197+ (3.7★)' },
      { metric: 'JustDial Reviews', value: '1,072+ (3.9★)' },
      { metric: 'Commission Saved', value: '15–25% per direct booking' },
    ],
    tech: ['Node.js', 'Express', 'MySQL', 'Prisma', 'Docker', 'Razorpay', 'WhatsApp API', 'Hostinger VPS'],
    liveUrl: 'https://thehotelroyalpalace.com',
    featured: true,
  },
  {
    slug: 'ims-erp',
    title: 'IMS-ERP',
    client: 'Internal / Client Product',
    industry: 'Business Operations / Retail',
    timeline: '2025–2026',
    categories: ['software', 'automation'],
    tagline: 'Google Sheets & Apps Script ERP — inventory, sales, purchases, and GST billing with zero monthly hosting cost.',
    problem: 'Small retail businesses and distributors in India need a reliable ERP for inventory, purchases, sales, and GST invoices, but enterprise ERP software costs ₹30,000+ per year.',
    solution: 'Built IMS-ERP using Google Apps Script and Google Sheets as the database, coupled with a Node.js web portal for OAuth login, Razorpay payments, and automated GST billing. Sold as a one-time lifetime license (₹9,999).',
    whatWeBuilt: [
      { title: 'Inventory Control', description: 'Full stock tracking, purchase orders, goods receipt, stock adjustments, and low-stock alerts.' },
      { title: 'Sales & GST Billing', description: 'GST-compliant invoicing with auto-calculation of 0%/5%/18% tax slabs.' },
      { title: 'Multi-User Portal', description: 'Role-based access control (Admin, Manager, Staff) with secure OAuth login.' },
      { title: '11-Point Security Audit', description: 'Closed all 11 Phase 0 security items including auth hardening and payment verification.' },
    ],
    results: [
      { metric: 'Security Issue Audit', value: '11/11 Fixed' },
      { metric: 'Hosting Cost', value: '₹0/month' },
      { metric: 'License Model', value: '₹9,999 One-time' },
      { metric: 'Files Audited', value: '37+ .gs/.html' },
    ],
    tech: ['Google Apps Script', 'Google Sheets', 'Node.js', 'OAuth 2.0', 'Razorpay', 'Supabase'],
    featured: true,
  },
  {
    slug: 'agentic-call',
    title: 'Agentic Call',
    client: 'SaaS Product',
    industry: 'AI Voice / Telephony',
    timeline: '2026',
    categories: ['ai', 'software'],
    tagline: 'AI Voice Calling SaaS for Indian SMBs — clinics, hotels, real estate, and coaching.',
    problem: 'Indian small businesses miss up to 40% of inbound customer calls during peak hours or after business operating times.',
    solution: 'Building an AI voice calling platform that answers phone calls, qualifies caller intent in natural Indian accents, and schedules appointments directly into business calendars.',
    whatWeBuilt: [
      { title: 'Marketing Platform', description: 'Phase 1 marketing website and landing page built with Next.js 15 and Docker.' },
      { title: 'AI Voice Architecture', description: 'Telephony webhook integration with natural Indian language speech models.' },
    ],
    results: [
      { metric: 'Phase 1 Site', value: 'Built & Live' },
      { metric: 'Target Response Time', value: '< 3 seconds' },
    ],
    tech: ['Next.js 15', 'Prisma', 'PostgreSQL', 'Docker', 'Redis', 'Tailwind'],
    featured: false,
  },
  {
    slug: 'ai-product-architect',
    title: 'AI Product Architect',
    client: 'SaaS Product',
    industry: 'AI Software / Developer Tools',
    timeline: '2026',
    categories: ['ai', 'software'],
    tagline: '20-document AI PRD & engineering specification compiler.',
    problem: 'Non-technical founders struggle to communicate their startup ideas to developers, leading to broken scopes and wasted budgets.',
    solution: 'Built an 11-agent AI pipeline that interviews founders and generates a 20-document engineering specification complete with DB schemas, API endpoints, and PDF/DOCX exports.',
    whatWeBuilt: [
      { title: '11-Agent Compiler', description: 'Sequential AI agents that analyze, spec, and validate product requirements.' },
      { title: 'PDF / DOCX Exporter', description: 'Real server-side PDF and DOCX document generation.' },
    ],
    results: [
      { metric: 'Documents Generated', value: '20 per blueprint' },
      { metric: 'Export Formats', value: 'PDF & DOCX' },
    ],
    tech: ['Next.js', 'Supabase', 'OpenRouter', 'AI Agents', 'Razorpay'],
    featured: false,
  },
  {
    slug: 'learnrt',
    title: 'Learnrt',
    client: 'Marketplace SaaS Product',
    industry: 'Digital Commerce / EdTech',
    timeline: '2026',
    categories: ['software'],
    tagline: 'India-first digital product marketplace for Bharat — notes, templates, tools, and code.',
    problem: 'Indian creators and digital sellers lack a domestic-first, UPI-native alternative to Gumroad with affordable Indian payment gateways like Cashfree.',
    solution: 'Built Learnrt — a mobile-first digital product marketplace where creators set up instant storefronts, sell notes/code/templates, and receive direct UPI payouts.',
    whatWeBuilt: [
      { title: 'Creator Storefronts', description: 'SEO-optimized digital product store pages with instant preview and download.' },
      { title: 'Cashfree & UPI Gateway', description: 'Native Indian payment checkout flow with zero international surcharge.' },
    ],
    results: [
      { metric: 'Platform Focus', value: 'Bharat Digital Commerce' },
      { metric: 'Payment Native', value: 'UPI / Cashfree' },
    ],
    tech: ['Next.js', 'Supabase', 'Cashfree API', 'TypeScript', 'PostgreSQL'],
    featured: false,
  },
  {
    slug: 'instaagent',
    title: 'InstaAgent',
    client: 'AI SaaS Product',
    industry: 'AI Video / Affiliate Marketing',
    timeline: '2026',
    categories: ['ai', 'automation'],
    tagline: 'AI UGC Reel generator for Indian affiliate creators.',
    problem: 'Affiliate marketers in India waste hours recording, editing, and captioning product review videos manually for Instagram Reels.',
    solution: 'Specced and building an automated AI pipeline: enter product link → AI generates script → avatar video with lip-sync → Hinglish captions → auto-publish to WhatsApp & Instagram.',
    whatWeBuilt: [
      { title: 'Link-to-Video Pipeline', description: 'Extracts product features from Amazon/Flipkart links and generates video scripts.' },
      { title: 'Hinglish Caption Engine', description: 'Auto-generates high-converting Hinglish captions and hashtag stacks.' },
    ],
    results: [
      { metric: 'Target Production Time', value: '< 60 seconds per video' },
      { metric: 'Primary Platform', value: 'Instagram Reels & WhatsApp' },
    ],
    tech: ['Next.js', 'n8n', 'Supabase', 'AI Video API', 'WhatsApp API'],
    featured: false,
  },
  {
    slug: 'graficverse',
    title: 'GraficVerse Agency',
    client: 'GraficVerse Studio',
    industry: 'Marketing & Brand Strategy',
    timeline: '2025–2026',
    categories: ['website', 'social-media'],
    tagline: 'Social media marketing agency co-founded with Shriyan Shakti in Bargarh, Odisha.',
    problem: 'Regional brands in Western Odisha needed high-tier graphic design, festival campaigns, and AI creative content.',
    solution: 'Jaggu engineered and deployed the complete agency website for GraficVerse studio, showcasing digital campaigns, portfolios, and agency services.',
    whatWeBuilt: [
      { title: 'Agency Website', description: 'Fast, responsive Next.js web presence with portfolio showcases.' },
      { title: 'Client Dashboard', description: 'Internal campaign and lead tracking workspace.' },
    ],
    results: [
      { metric: 'Live Website', value: 'graficverse.com' },
      { metric: 'Active Clients', value: 'Multiple local brands' },
    ],
    tech: ['Next.js', 'Tailwind', 'TypeScript', 'Vercel'],
    liveUrl: 'https://graficverse.com',
    featured: false,
  },
  {
    slug: 'content-factory',
    title: 'Content Factory V1.1',
    client: 'Internal Automation Engine',
    industry: 'AI Content Generation',
    timeline: '2026',
    categories: ['automation', 'ai'],
    tagline: 'n8n + Claude AI workflow automating the entire social media content lifecycle.',
    problem: 'Maintaining daily social media presence across Instagram and LinkedIn requires constant prompt writing and manual formatting.',
    solution: 'Built an n8n workflow triggered via webhooks that receives a topic, passes it through 5 specialized Claude AI prompts, scores quality, and returns publication-ready carousels & Reel scripts.',
    whatWeBuilt: [
      { title: 'n8n Workflow Engine', description: 'Webhook-triggered pipeline self-hosted on Render.' },
      { title: '5 AI Prompt System', description: 'System, Instagram, LinkedIn, Reel, and AI Quality Scorer prompts.' },
    ],
    results: [
      { metric: 'n8n Workflow ID', value: 'pRbMFW2ECfwT05iF' },
      { metric: 'Content Quality Threshold', value: '80+ / 100 auto-pass' },
    ],
    tech: ['n8n', 'Claude API', 'Render', 'Webhook API'],
    featured: false,
  },
  {
    slug: 'agenticverse-website',
    title: 'AgenticVerse.in Empire',
    client: 'AgenticVerse (Internal)',
    industry: 'Technology / Brand',
    timeline: '2026',
    categories: ['website'],
    tagline: 'Jaggu\'s Digital Empire platform — Next.js 16, 5-color design system, animated terminal.',
    problem: 'Needed a company platform that highlights real technical craft, personal brand authority, and live client proof.',
    solution: 'Rebuilt agenticverse.in into an 8-section narrative empire site with 5-color palette, interactive project terminal, bento grids, and dedicated case study pages.',
    whatWeBuilt: [
      { title: 'Design System v3.0', description: '5-color palette (Void, Signal Orange, Violet, Emerald, Bone) + ambient lighting.' },
      { title: 'Interactive Terminal', description: 'Real-time CSS/JS animated terminal running project status logs.' },
      { title: 'Hotel Royal Palace Case Study', description: 'Full case study showcasing real production client delivery.' },
    ],
    results: [
      { metric: 'Pages Built', value: '24 static pages' },
      { metric: 'Build Time', value: '< 10s Turbopack' },
      { metric: 'Type Safety', value: '100% Strict' },
    ],
    tech: ['Next.js 16', 'TypeScript', 'Vanilla CSS', 'Framer Motion', 'Vercel'],
    liveUrl: 'https://agenticverse.in',
    featured: false,
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find(c => c.slug === slug);
}

export const categoryLabels: Record<PortfolioCategory, string> = {
  software: 'Software',
  automation: 'Automation',
  ai: 'AI',
  website: 'Website',
  'social-media': 'Social Media',
};
