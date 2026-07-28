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
    slug: 'hotelos',
    name: 'HotelOS',
    tagline: 'The operating system for modern hotels.',
    description: 'HotelOS is a complete hotel management system built on Google Sheets and Apps Script — zero server cost, zero complexity. Manage bookings, rooms, guests, billing, staff access, and GST-compliant invoicing from a single dashboard.',
    category: 'business-system',
    status: 'beta',
    tech: ['Google Apps Script', 'Google Sheets', 'Node.js', 'JavaScript'],
    features: [
      { title: 'Booking Management', description: 'Full reservation system with room assignment, check-in/check-out, and availability calendar.' },
      { title: 'GST Billing', description: 'Auto-generate GST-compliant invoices with correct 0%/5%/18% slab calculation based on room tariff.' },
      { title: 'Staff Access Control', description: 'Role-based access control — Manager, Receptionist, Accounts, and Owner roles with different permissions.' },
      { title: 'Revenue Reports', description: 'Daily, monthly, and custom date range reports with occupancy rate, revenue, and payment breakdown.' },
      { title: 'UPI + Card Payments', description: 'Track payment methods including UPI, cash, card, and bank transfer with reconciliation support.' },
      { title: 'Guest History', description: 'Maintain a guest database with stay history, preferences, and contact details for repeat business.' },
    ],
    pricing: [
      {
        name: 'One-time License',
        price: '₹9,999',
        features: ['Lifetime access', 'Google Sheets setup', 'GST billing', 'All modules included', 'Setup guide + walkthrough', '30-day email support'],
        cta: 'Get HotelOS',
        highlight: true,
      },
    ],
    useCases: [
      'Small to mid-size hotels (10–100 rooms)',
      'Resorts and homestays',
      'Guest houses and lodges',
      'Budget hotel chains with multiple properties',
    ],
    integrations: ['Google Sheets', 'Google Drive', 'Gmail (email receipts)', 'UPI', 'Razorpay (portal)'],
    faq: [
      { q: 'Do I need coding knowledge to use HotelOS?', a: 'No. Once set up by our team, it runs fully inside Google Sheets. No coding needed for daily operations.' },
      { q: 'Is my data safe?', a: 'Your data lives in your own Google Drive account — we never have access to your hotel data.' },
      { q: 'Does it support multiple properties?', a: 'Currently single-property. Multi-property support is on the roadmap.' },
      { q: 'What happens after purchase?', a: 'We deploy the system to your Google account, run a demo with your team, and provide the full setup documentation.' },
    ],
    demoNote: 'HotelOS is currently in beta. Book a demo to see it live.',
  },
  {
    slug: 'content-factory',
    name: 'Content Factory',
    tagline: 'AI-powered content engine for your business.',
    description: 'Content Factory automates social media content creation using AI. Give it a topic, it generates Instagram captions, LinkedIn posts, Reel scripts, and quality scores — all in one workflow. Built on n8n and Claude API.',
    category: 'automation',
    status: 'internal',
    tech: ['n8n', 'Claude API', 'Webhook', 'JSON'],
    features: [
      { title: 'Multi-Platform Output', description: 'One topic generates content for Instagram, LinkedIn, and short-form video scripts simultaneously.' },
      { title: 'AI Quality Scoring', description: 'Every piece of content gets a quality score (0–100). Only content above 80 is approved for publishing.' },
      { title: 'Brand Voice System', description: 'System prompt ensures all content matches your brand tone, language, and style guidelines.' },
      { title: 'Webhook Trigger', description: 'Send a topic via webhook — receive formatted, ready-to-publish content back automatically.' },
      { title: 'Revision Loop', description: 'Low-scoring content triggers an automatic revision request with specific improvement notes.' },
      { title: 'n8n Integration', description: 'Runs on your own n8n instance — full control, no third-party dependency.' },
    ],
    pricing: [
      {
        name: 'Starter',
        price: '₹1,000',
        period: '/month',
        features: ['50 content pieces/month', 'Instagram + LinkedIn', 'Quality scoring', 'Basic brand voice'],
        cta: 'Contact Us',
      },
      {
        name: 'Growth',
        price: '₹2,500',
        period: '/month',
        features: ['200 content pieces/month', 'All platforms', 'Quality scoring', 'Custom brand voice', 'Priority support'],
        cta: 'Contact Us',
        highlight: true,
      },
      {
        name: 'Agency',
        price: '₹5,000',
        period: '/month',
        features: ['Unlimited content', 'Multiple brands', 'Custom AI training', 'Analytics dashboard', 'Dedicated support'],
        cta: 'Contact Us',
      },
    ],
    useCases: [
      'Marketing agencies managing multiple client accounts',
      'Businesses wanting consistent daily social media presence',
      'Content creators needing AI-assisted production',
      'E-commerce brands with product-based content needs',
    ],
    integrations: ['n8n', 'Claude API', 'Instagram', 'LinkedIn', 'Webhook'],
    faq: [
      { q: 'Is this tool available now?', a: 'Content Factory is currently used internally. We are onboarding early clients. Contact us to join the waitlist.' },
      { q: 'What AI does it use?', a: 'Currently powered by Claude (Anthropic). We can configure other models on request.' },
      { q: 'Do I need my own n8n?', a: 'No. We host and manage the n8n instance for you as part of the subscription.' },
    ],
    demoNote: 'Content Factory is in private beta. Contact us to get early access.',
  },
  {
    slug: 'leadbot',
    name: 'LeadBot',
    tagline: 'AI-powered WhatsApp lead capture and follow-up.',
    description: 'LeadBot is an intelligent WhatsApp AI agent that captures leads from your website or social media, qualifies them with smart questions, and follows up automatically — so you never lose a potential client while you sleep.',
    category: 'ai-agent',
    status: 'coming-soon',
    tech: ['WhatsApp Business API', 'n8n', 'Claude API', 'Supabase', 'Next.js'],
    features: [
      { title: 'Instant Lead Capture', description: 'Respond to every inquiry in under 30 seconds — 24/7, on WhatsApp where your customers already are.' },
      { title: 'Smart Qualification', description: 'Asks the right questions to qualify leads by budget, timeline, and requirement before handing off to you.' },
      { title: 'Automated Follow-up', description: 'Follows up with cold leads at scheduled intervals — so no opportunity slips through.' },
      { title: 'CRM Integration', description: 'Every lead is logged with full conversation history, qualification score, and contact details.' },
      { title: 'Handoff to Human', description: 'When a lead is hot, the bot notifies you and transfers the conversation seamlessly.' },
      { title: 'Multi-language', description: 'Handles conversations in English, Hindi, and regional languages based on customer preference.' },
    ],
    pricing: [
      {
        name: 'Starter',
        price: '₹2,000',
        period: '/month',
        features: ['Up to 500 leads/month', 'WhatsApp Business API', 'Basic qualification', 'Email notifications'],
        cta: 'Join Waitlist',
      },
      {
        name: 'Growth',
        price: '₹5,000',
        period: '/month',
        features: ['Unlimited leads', 'Smart qualification', 'Auto follow-up', 'CRM dashboard', 'Priority support'],
        cta: 'Join Waitlist',
        highlight: true,
      },
    ],
    useCases: [
      'Real estate agencies and builders',
      'Clinics and healthcare providers',
      'Coaching and education businesses',
      'E-commerce and retail with high inquiry volume',
    ],
    integrations: ['WhatsApp Business API', 'Meta Business Suite', 'Supabase', 'n8n', 'Email'],
    faq: [
      { q: 'When will LeadBot be available?', a: 'LeadBot is currently in development. Join the waitlist to be among the first to get access.' },
      { q: 'Do I need a WhatsApp Business account?', a: 'Yes. You need a WhatsApp Business API account. We help with the setup as part of onboarding.' },
    ],
    demoNote: 'LeadBot is coming soon. Join the waitlist for early access and founding member pricing.',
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
