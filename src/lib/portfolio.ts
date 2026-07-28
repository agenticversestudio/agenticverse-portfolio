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
    slug: 'ims-erp',
    title: 'IMS-ERP',
    client: 'Internal / Client Product',
    industry: 'Business Operations / Retail',
    timeline: 'Ongoing (2026)',
    categories: ['software', 'automation'],
    tagline: 'A complete inventory and business management ERP built on Google Sheets and Apps Script.',
    problem: 'Small and medium businesses in India need a robust ERP system for inventory, sales, purchases, and GST compliance — but enterprise software is too expensive, and spreadsheets are too limited. They needed a system that is powerful, free to host, and works without technical expertise.',
    solution: 'We built IMS-ERP — a full ERP system using Google Apps Script and Google Sheets as the database, with a Node.js web portal for easy access, Razorpay for payments, and Supabase for real-time sync. The system includes role-based access, GST billing, purchase management, inventory tracking, and an affiliate program.',
    whatWeBuilt: [
      { title: 'Inventory Management', description: 'Full stock tracking with purchase orders, goods receipt, stock adjustments, and low-stock alerts.' },
      { title: 'Sales & Billing', description: 'GST-compliant invoicing with Razorpay payment integration and automated receipt generation.' },
      { title: 'Multi-User Access', description: 'Role-based access control (Admin, Manager, Staff) with secure login via the web portal.' },
      { title: 'Financial Reports', description: 'P&L statements, sales reports, purchase reports, and custom date-range analytics.' },
      { title: 'Security Audit', description: 'Comprehensive 11-point security audit — authentication hardening, payment verification, and data protection.' },
      { title: 'Affiliate Program', description: 'Built-in referral system with commission tracking for business partners.' },
    ],
    results: [
      { metric: 'Security Issues Fixed', value: '11/11' },
      { metric: 'Backend Files Audited', value: '37+' },
      { metric: 'Bug Categories Resolved', value: '8' },
      { metric: 'Hosting Cost', value: '₹0/month' },
    ],
    tech: ['Google Apps Script', 'Google Sheets', 'Node.js', 'Supabase', 'Razorpay', 'bcryptjs'],
    featured: true,
  },
  {
    slug: 'hotelos',
    title: 'HotelOS',
    client: 'Product (Beta)',
    industry: 'Hospitality',
    timeline: '2026',
    categories: ['software', 'automation'],
    tagline: 'Hotel management system built on Google Sheets — zero server cost, full GST compliance.',
    problem: 'Small hotels and guesthouses in India cannot afford expensive hotel management software. They manage bookings in notebooks, bills manually, and have no visibility into their business performance.',
    solution: 'HotelOS runs entirely inside Google Sheets with a Google Apps Script backend — so there is zero server cost, zero technical setup for the client, and zero monthly fees beyond the one-time license. It covers bookings, billing, RBAC, GST, and reports.',
    whatWeBuilt: [
      { title: 'Booking System', description: 'Full reservation management with room assignments and availability.' },
      { title: 'GST Billing', description: 'Auto-calculated invoices with correct slab rates and GSTIN on all documents.' },
      { title: 'Staff RBAC', description: 'Four role levels — Owner, Manager, Receptionist, Accounts — each with distinct permissions.' },
      { title: 'Revenue Reports', description: 'Daily and monthly P&L with occupancy rates and payment method breakdown.' },
    ],
    results: [
      { metric: 'Hosting Cost', value: '₹0' },
      { metric: 'Setup Time', value: '< 1 day' },
      { metric: 'Modules Built', value: '11' },
      { metric: 'License Price', value: '₹9,999' },
    ],
    tech: ['Google Apps Script', 'Google Sheets', 'JavaScript', 'UPI Integration'],
    featured: false,
  },
  {
    slug: 'agenticverse-website',
    title: 'AgenticVerse.in',
    client: 'AgenticVerse (Internal)',
    industry: 'Technology / Agency',
    timeline: '2026',
    categories: ['website'],
    tagline: 'AI-first company website built with Next.js 15 — Premium Dark Editorial design system.',
    problem: 'AgenticVerse needed a website that positioned it not as a generic web agency but as an AI-first technology company building intelligent systems. The site needed to communicate trust, capability, and vision — with zero fake case studies.',
    solution: 'Built with Next.js 15, TypeScript, Vanilla CSS, and Framer Motion. Custom design system (Premium Dark Editorial v2.0) with warm black, signal orange, and bone palette. Every section drives toward a specific conversion action.',
    whatWeBuilt: [
      { title: 'Design System v2.0', description: 'Complete design token system — colors, typography, spacing, shadows, motion.' },
      { title: 'Multi-Page Platform', description: 'Home, Marketplace, Services, Tools, Portfolio, About, and Contact pages.' },
      { title: 'Marketplace', description: 'Product discovery and detail pages for HotelOS, Content Factory, and LeadBot.' },
      { title: 'Lead Generation', description: 'Conversion-optimized Services page with project brief form.' },
    ],
    results: [
      { metric: 'Pages Built', value: '8+' },
      { metric: 'Design Tokens', value: '40+' },
      { metric: 'Core Web Vitals', value: 'A' },
      { metric: 'Time to Build', value: '1 week' },
    ],
    tech: ['Next.js 15', 'TypeScript', 'Vanilla CSS', 'Framer Motion', 'Vercel'],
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
