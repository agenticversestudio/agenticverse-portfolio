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
    title: 'IMS-ERP Business System',
    client: 'Business Solution / Product',
    industry: 'Business Operations / Retail',
    timeline: '2025–2026',
    categories: ['software', 'automation'],
    tagline: 'Google Sheets & Apps Script ERP — inventory, sales, purchases, and GST billing with zero monthly hosting cost.',
    problem: 'Small retail businesses and distributors in India need a reliable ERP for inventory, purchases, sales, and GST invoices, but enterprise ERP software costs ₹30,000+ per year.',
    solution: 'Built IMS-ERP using Google Apps Script and Google Sheets as the database, coupled with a Node.js web portal for OAuth login, Razorpay payments, and automated GST billing. Sold as a ready-to-use business system.',
    whatWeBuilt: [
      { title: 'Inventory Control', description: 'Full stock tracking, purchase orders, goods receipt, stock adjustments, and low-stock alerts.' },
      { title: 'Sales & GST Billing', description: 'GST-compliant invoicing with auto-calculation of 0%/5%/18% tax slabs.' },
      { title: 'Multi-User Portal', description: 'Role-based access control (Admin, Manager, Staff) with secure OAuth login.' },
      { title: 'Security Audited', description: 'Hardened auth, rate limiting, and verification routines.' },
    ],
    results: [
      { metric: 'Hosting Cost', value: '₹0/month' },
      { metric: 'GST Support', value: '0%, 5%, 18% Slabs' },
      { metric: 'Architecture', value: 'Google Sheets + Apps Script' },
    ],
    tech: ['Google Apps Script', 'Google Sheets', 'Node.js', 'OAuth 2.0', 'Razorpay', 'Supabase'],
    featured: true,
  },
  {
    slug: 'graficverse',
    title: 'GraficVerse Media Agency',
    client: 'GraficVerse Studio',
    industry: 'Digital Marketing & Media',
    timeline: '2024–2026',
    categories: ['social-media', 'website'],
    tagline: 'Regional marketing agency studio co-founded with Shriyan Shakti in Bargarh, Odisha.',
    problem: 'Local businesses in Odisha and Tier-2/3 cities struggle with brand identity, digital marketing, and content generation.',
    solution: 'Co-founded GraficVerse to provide full digital agency services — website design, brand positioning, video media, and social campaign execution.',
    whatWeBuilt: [
      { title: 'Agency Website', description: 'Custom website built with Next.js and Tailwind CSS.' },
      { title: 'Social Content Engine', description: 'Automated graphics and video workflow for client campaigns.' },
    ],
    results: [
      { metric: 'Studio Status', value: 'Active Agency' },
      { metric: 'Location', value: 'Bargarh, Odisha' },
    ],
    tech: ['Next.js', 'Tailwind CSS', 'Figma', 'Digital Media'],
    featured: true,
  },
  {
    slug: 'ai-agents',
    title: 'Custom AI Voice & Lead Qualification Agents',
    client: 'Custom Service Solution',
    industry: 'Artificial Intelligence / Automation',
    timeline: '2025–2026',
    categories: ['ai', 'automation'],
    tagline: '24/7 intelligent voice receptionists and WhatsApp lead qualification bots tailored for Indian SMBs.',
    problem: 'Indian businesses miss up to 40% of inbound customer calls during peak hours or after business operating times.',
    solution: 'We build custom AI agents that answer phone calls, qualify customer intent in natural accents, and schedule appointments directly into calendars.',
    whatWeBuilt: [
      { title: 'AI Voice Receptionist', description: 'Answers incoming calls, collects requirements, and logs leads in real-time.' },
      { title: 'WhatsApp Lead Bot', description: 'Instant WhatsApp follow-up and verification workflow.' },
    ],
    results: [
      { metric: 'Response Time', value: '< 3 seconds' },
      { metric: 'Availability', value: '24/7/365' },
    ],
    tech: ['Next.js', 'PostgreSQL', 'Docker', 'AI Speech APIs', 'WhatsApp API'],
    featured: true,
  },
  {
    slug: 'fullstack-web',
    title: 'Full-Stack Web & SaaS Engineering',
    client: 'Custom Client Engineering',
    industry: 'Software Development',
    timeline: '2024–2026',
    categories: ['software', 'website'],
    tagline: 'High-performance Next.js 16 platforms, custom REST APIs, and database engineering built for scale.',
    problem: 'Businesses struggle with slow, template-heavy websites that fail to convert visitors or scale under traffic.',
    solution: 'We build custom full-stack web applications from scratch with modern JavaScript/TypeScript frameworks, secure auth, payment gateways, and cloud deployment.',
    whatWeBuilt: [
      { title: 'Custom Web Apps', description: 'Next.js 16 frontend with responsive CSS and ultra-fast page speed.' },
      { title: 'Scalable Backends', description: 'Node.js/Express REST APIs with PostgreSQL/MySQL databases.' },
    ],
    results: [
      { metric: 'Page Speed', value: '95+ Lighthouse Score' },
      { metric: 'Tech Stack', value: 'Next.js + Node.js + SQL' },
    ],
    tech: ['Next.js 16', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Docker'],
    featured: true,
  },
  {
    slug: 'workflow-automation',
    title: 'n8n & Enterprise Automation Pipelines',
    client: 'Automation Service',
    industry: 'Business Automation',
    timeline: '2025–2026',
    categories: ['automation'],
    tagline: 'Eliminate manual spreadsheet work with automated webhook pipelines connecting CRM, billing, and notification channels.',
    problem: 'Operations teams spend hours manually copying data between sheets, emails, WhatsApp messages, and invoicing software.',
    solution: 'We build custom n8n workflows and webhook pipelines that automate data sync, customer notifications, PDF generation, and report delivery.',
    whatWeBuilt: [
      { title: 'n8n Workflow Engine', description: 'Self-hosted n8n instance processing webhooks, API triggers, and cron schedules.' },
      { title: 'Multi-App Integration', description: 'Connects Google Sheets, WhatsApp API, Payment Gateways, and CRMs automatically.' },
    ],
    results: [
      { metric: 'Time Saved', value: '10+ hours/week per workflow' },
      { metric: 'Error Rate', value: '0% Manual Data Errors' },
    ],
    tech: ['n8n', 'Webhooks', 'Docker', 'REST APIs', 'Node.js'],
    featured: true,
  },
  {
    slug: 'shriyan-shakti-portfolio',
    title: 'Shriyan Shakti — Portfolio',
    client: 'Shriyan Shakti, GraficVerse Co-founder',
    industry: 'Creative / Personal Branding',
    timeline: '2026',
    categories: ['website'],
    tagline: 'Personal portfolio site for GraficVerse co-founder Shriyan Shakti, showcasing his work as a Creative Graphic Designer & AI Specialist.',
    problem: 'Shriyan needed a personal portfolio site to showcase his graphic design and AI specialist work under his own name, separate from the GraficVerse studio brand.',
    solution: 'Built and shipped a personal portfolio site using Google Antigravity, deployed live on Vercel.',
    whatWeBuilt: [
      { title: 'Personal Portfolio Site', description: 'Showcase site for Shriyan\'s design and AI work, built with Google Antigravity.' },
    ],
    results: [
      { metric: 'Live Site', value: 'shriyan-shakti-portfolio.vercel.app' },
    ],
    tech: ['Google Antigravity', 'Vercel'],
    liveUrl: 'https://shriyan-shakti-portfolio.vercel.app/',
    featured: false,
  },
];

export const categoryLabels: Record<PortfolioCategory, string> = {
  'software': 'Custom Software',
  'automation': 'Automation',
  'ai': 'AI Solution',
  'website': 'Website',
  'social-media': 'Media Agency',
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find(c => c.slug === slug);
}
