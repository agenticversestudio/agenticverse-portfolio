export type ProductStatus = 'live' | 'beta' | 'coming-soon' | 'internal' | 'planned';
export type ProductCategory = 'saas' | 'ai-agent' | 'automation' | 'business-system';

export interface ProductFeature {
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  features: string[];
  cta: string;
  highlight?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  status: ProductStatus;
  tech: string[];
  features: ProductFeature[];
  pricing: PricingPlan[];
  useCases: string[];
  integrations: string[];
  faq: { q: string; a: string }[];
  demoNote?: string;
}

export const products: Product[] = [
  {
    slug: 'ims-erp',
    name: 'IMS-ERP',
    tagline: 'Google Sheets ERP for Inventory, Sales & GST Billing.',
    description: 'IMS-ERP is a complete inventory management and billing system built on Google Sheets and Apps Script with a Node.js web portal — zero server hosting cost. Sold as a one-time lifetime license (₹9,999).',
    category: 'business-system',
    status: 'live',
    tech: ['Google Apps Script', 'Google Sheets', 'Node.js', 'OAuth 2.0', 'Razorpay', 'Supabase'],
    features: [
      { title: 'Inventory Control', description: 'Stock tracking, purchase orders, goods receipt, and low-stock alerts.' },
      { title: 'GST Billing', description: 'Auto-generate GST-compliant invoices with correct slab calculation (0%/5%/18%).' },
      { title: 'Multi-User Portal', description: 'Role-based access control (Admin, Manager, Staff) with secure OAuth login.' },
      { title: 'Financial Reports', description: 'P&L statements, daily sales reports, and custom date-range analytics.' },
      { title: 'Razorpay Integration', description: 'Track payment methods (UPI, Card, Cash) with automated receipt generation.' },
      { title: 'Zero Monthly Cost', description: 'Runs on client\'s own Google account — no monthly server bill.' },
    ],
    pricing: [
      {
        name: 'One-time License',
        price: '₹9,999',
        features: ['Lifetime access', 'Google Sheets setup', 'GST billing', 'All modules included', 'Setup guide + walkthrough', '30-day support'],
        cta: 'Get IMS-ERP',
        highlight: true,
      },
    ],
    useCases: [
      'Small to mid-size retail stores and distributors',
      'Manufacturing units needing simple inventory',
      'Wholesalers requiring GST billing',
      'Traders looking for zero hosting cost ERP',
    ],
    integrations: ['Google Sheets', 'Google Drive', 'Node.js Portal', 'Razorpay', 'UPI'],
    faq: [
      { q: 'Do I need coding knowledge to use IMS-ERP?', a: 'No. The system runs inside a simple web portal and Google Sheets. No coding required.' },
      { q: 'Is my data safe?', a: 'Your data lives in your own Google Drive account — we do not store your inventory data.' },
      { q: 'Are there any monthly fees?', a: 'None. You pay a one-time license fee of ₹9,999.' },
    ],
    demoNote: 'IMS-ERP is live with security phase completed. Contact Jaggu for demo.',
  },
  {
    slug: 'agentic-call',
    name: 'Agentic Call',
    tagline: 'AI Voice Calling SaaS for Indian SMBs.',
    description: 'Agentic Call is an intelligent AI voice agent platform that handles inbound and outbound phone calls for clinics, hotels, real estate agencies, and coaching institutes in natural Indian accents and languages.',
    category: 'ai-agent',
    status: 'beta',
    tech: ['Next.js 15', 'Prisma', 'PostgreSQL', 'Docker', 'Redis', 'AI Voice API'],
    features: [
      { title: 'AI Voice Receptionist', description: 'Answers customer phone calls 24/7 with natural conversational AI.' },
      { title: 'Appointment Booking', description: 'Schedules appointments, room bookings, or site visits directly into your calendar.' },
      { title: 'Lead Qualification', description: 'Asks smart questions to qualify caller intent and budget.' },
      { title: 'Call Transcripts & CRM', description: 'Logs every call transcript, recording, and extracted lead data automatically.' },
    ],
    pricing: [
      {
        name: 'Starter',
        price: '₹2,500',
        period: '/month',
        features: ['500 call minutes/month', '1 AI agent', 'CRM dashboard', 'Email alerts'],
        cta: 'Get Started',
      },
      {
        name: 'Growth',
        price: '₹6,000',
        period: '/month',
        features: ['2,000 call minutes/month', '3 AI agents', 'WhatsApp integration', 'Priority support'],
        cta: 'Get Started',
        highlight: true,
      },
    ],
    useCases: [
      'Clinics & OPD booking desks',
      'Hotels & homestays for inquiry calls',
      'Real estate agents for site visit scheduling',
      'Coaching centers for student admission inquiries',
    ],
    integrations: ['Twilio / Telephony API', 'PostgreSQL', 'WhatsApp API', 'Google Calendar'],
    faq: [
      { q: 'Does it support Indian accents?', a: 'Yes, trained specifically for Indian English, Hindi, and regional language accents.' },
      { q: 'Can I transfer calls to a real human?', a: 'Yes, hot leads can be transferred to your phone line instantly.' },
    ],
    demoNote: 'Phase 1 live. Contact Jaggu for a live voice call test.',
  },
  {
    slug: 'ai-product-architect',
    name: 'AI Product Architect',
    tagline: '20-Document AI PRD & Engineering Blueprint Generator.',
    description: 'Turns a founder\'s raw startup idea into a 20-document technical engineering specification using an 11-agent AI pipeline. Includes real PDF/DOCX exports.',
    category: 'saas',
    status: 'beta',
    tech: ['Next.js', 'Supabase', 'OpenRouter', 'AI Agents', 'Razorpay', 'TypeScript'],
    features: [
      { title: '11 AI Agent Pipeline', description: 'Specialized AI agents draft PRDs, DB schemas, API specs, security protocols, and UX flows.' },
      { title: '20 Engineering Docs', description: 'Generates complete product requirement documents ready for developers.' },
      { title: 'PDF & DOCX Export', description: 'Export full blueprints to formatted PDF or Word documents with one click.' },
    ],
    pricing: [
      {
        name: 'Single Blueprint',
        price: '₹1,499',
        period: '/project',
        features: ['Full 20-document specification', '11 AI agent compiler', 'PDF & DOCX download', '1 revision round'],
        cta: 'Build Blueprint',
        highlight: true,
      },
    ],
    useCases: ['Startup founders needing dev specs', 'Agencies building client scopes', 'Freelancers quoting projects'],
    integrations: ['Supabase', 'OpenRouter', 'Razorpay'],
    faq: [{ q: 'Is this just a prompt wrapper?', a: 'No, it uses an 11-agent orchestrator with sequential document validation.' }],
  },
  {
    slug: 'content-factory',
    name: 'Content Factory',
    tagline: 'n8n + Claude AI content generation pipeline.',
    description: 'Content Factory automates social media content creation. Feed a topic via webhook — receive formatted Instagram carousels, LinkedIn posts, and Reel scripts.',
    category: 'automation',
    status: 'internal',
    tech: ['n8n', 'Claude API', 'Webhook', 'JSON'],
    features: [
      { title: 'Multi-Platform Output', description: 'Generates Instagram, LinkedIn, and Reel scripts from one topic.' },
      { title: 'AI Quality Scoring', description: 'Ranks generated content on a 0–100 scale for quality assurance.' },
    ],
    pricing: [
      { name: 'Managed Workflow', price: '₹2,500', period: '/month', features: ['n8n setup', 'Claude API integration', 'Custom brand voice'], cta: 'Contact Us' }
    ],
    useCases: ['Social media agencies', 'Content creators', 'Brands needing daily posts'],
    integrations: ['n8n', 'Claude API', 'Instagram', 'LinkedIn'],
    faq: [{ q: 'How does it work?', a: 'Runs as a workflow in n8n triggered by webhooks.' }],
  },
  {
    slug: 'hotelos',
    name: 'HotelOS 2.0',
    tagline: 'Modern SaaS operating system for hotels & homestays.',
    description: 'HotelOS 2.0 is a modern cloud hotel management suite planned with Next.js and FastAPI. Designed for boutique hotels, resorts, and homestays needing multi-property management.',
    category: 'business-system',
    status: 'planned',
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'Supabase'],
    features: [
      { title: 'Multi-Property Support', description: 'Manage multiple hotel properties from one owner dashboard.' },
      { title: 'Direct Booking Engine', description: 'Commission-free booking portal for guests.' },
    ],
    pricing: [
      { name: 'SaaS Plan', price: '₹3,000', period: '/month', features: ['Multi-property', 'Direct booking', 'GST invoice'], cta: 'Join Waitlist' }
    ],
    useCases: ['Boutique hotels', 'Resorts', 'Homestay networks'],
    integrations: ['PostgreSQL', 'Razorpay', 'WhatsApp'],
    faq: [{ q: 'When is HotelOS 2.0 launching?', a: 'Currently in planning phase. Hotel Royal Palace direct booking engine is the live precursor.' }],
  },
  {
    slug: 'leadbot',
    name: 'LeadBot',
    tagline: 'WhatsApp AI lead capture and follow-up.',
    description: 'Intelligent WhatsApp AI assistant that responds to customer inquiries, qualifies leads, and logs hot opportunities 24/7.',
    category: 'ai-agent',
    status: 'coming-soon',
    tech: ['WhatsApp Business API', 'n8n', 'Claude API', 'Supabase'],
    features: [
      { title: 'Instant Response', description: 'Responds to inquiries in under 30 seconds on WhatsApp.' },
    ],
    pricing: [
      { name: 'Starter', price: '₹2,000', period: '/month', features: ['500 leads/month', 'WhatsApp API'], cta: 'Join Waitlist' }
    ],
    useCases: ['Real estate agents', 'Clinics', 'Coaching centers'],
    integrations: ['WhatsApp API', 'n8n'],
    faq: [{ q: 'Status?', a: 'Coming soon.' }],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export const statusLabels: Record<ProductStatus, string> = {
  live: 'Live',
  beta: 'Beta',
  'coming-soon': 'Coming Soon',
  internal: 'Internal',
  planned: 'Planned',
};

export const categoryLabels: Record<ProductCategory, string> = {
  saas: 'SaaS',
  'ai-agent': 'AI Agent',
  automation: 'Automation',
  'business-system': 'Business System',
};
