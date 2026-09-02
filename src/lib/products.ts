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
    name: 'IMS-ERP Business System',
    tagline: 'Google Sheets ERP for Inventory, Sales & GST Billing.',
    description: 'IMS-ERP is a complete inventory management and billing system built on Google Sheets and Apps Script with a Node.js web portal — zero server hosting cost. Ready to deploy for small businesses.',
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
        name: 'Ready-to-Use License',
        price: 'Contact for Quote',
        features: ['Lifetime access', 'Google Sheets setup', 'GST billing', 'All modules included', 'Setup guide + walkthrough', 'Support included'],
        cta: 'Inquire About IMS-ERP',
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
      { q: 'Are there any monthly fees?', a: 'None. It runs on client Google accounts with zero server hosting bills.' },
    ],
    demoNote: 'IMS-ERP is fully ready to deploy. Contact Jaggu for a live demo.',
  },
  {
    slug: 'ai-agents',
    name: 'Custom AI Voice & Lead Agents',
    tagline: '24/7 Intelligent Voice Receptionists & WhatsApp Bots.',
    description: 'We build and deploy custom AI voice agent solutions that handle inbound phone calls and WhatsApp lead qualification for Indian SMBs in natural accents.',
    category: 'ai-agent',
    status: 'live',
    tech: ['Next.js 16', 'PostgreSQL', 'Docker', 'AI Speech APIs', 'WhatsApp API'],
    features: [
      { title: 'AI Voice Receptionist', description: 'Answers customer phone calls 24/7 with natural conversational AI.' },
      { title: 'Appointment Booking', description: 'Schedules appointments, room bookings, or site visits directly into your calendar.' },
      { title: 'Lead Qualification', description: 'Asks smart questions to qualify caller intent and requirements.' },
      { title: 'Call Transcripts & CRM Sync', description: 'Logs call transcripts and extracted lead data automatically.' },
    ],
    pricing: [
      {
        name: 'Custom Deployment',
        price: 'Bespoke Quote',
        features: ['Dedicated AI agent setup', 'Custom prompt & knowledge base', 'WhatsApp API integration', 'CRM & Calendar sync'],
        cta: 'Request Agent Demo',
        highlight: true,
      },
    ],
    useCases: [
      'Hotels & Resorts handling guest booking inquiries',
      'Clinics and doctors booking patient appointments',
      'Real Estate agents capturing buyer inquiries',
      'Coaching institutes handling admissions',
    ],
    integrations: ['WhatsApp API', 'Google Calendar', 'Node.js', 'PostgreSQL', 'n8n'],
    faq: [
      { q: 'Can the AI understand regional languages?', a: 'Yes, our voice agents support English, Hindi, and regional accents.' },
      { q: 'How are calls transferred to human staff?', a: 'High-intent calls can be live transferred to your desk manager instantly.' },
    ],
  },
];

export const categoryLabels: Record<ProductCategory, string> = {
  'saas': 'SaaS Platform',
  'ai-agent': 'AI Agent',
  'automation': 'Automation',
  'business-system': 'Business System',
};

export const statusLabels: Record<ProductStatus, string> = {
  'live': 'Live System',
  'beta': 'Beta Access',
  'coming-soon': 'Coming Soon',
  'internal': 'Internal System',
  'planned': 'Planned',
};

export function getProduct(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}
