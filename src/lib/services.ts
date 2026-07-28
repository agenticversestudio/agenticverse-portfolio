export interface Service {
  slug: string;
  icon: string;
  category: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  tech: string[];
  priceRange: string;
  ctaLabel: string;
}

export const services: Service[] = [
  {
    slug: 'ai-agents',
    icon: '🤖',
    category: 'TIER 2 — PREMIUM',
    title: 'AI Agent Development',
    tagline: 'Deploy intelligent workers that operate 24/7.',
    description: 'We build custom AI agents that handle real business operations — lead qualification, customer support, booking, content creation, internal operations, and more. These are not chatbots. They are intelligent systems that perceive, decide, and act.',
    deliverables: [
      'Custom AI agent architecture and design',
      'Integration with your existing tools and workflows',
      'WhatsApp, Telegram, web, or API-based deployment',
      'Testing, monitoring, and maintenance',
      'Full documentation and handover',
    ],
    tech: ['Claude API', 'OpenAI', 'n8n', 'Supabase', 'FastAPI', 'WhatsApp Business API'],
    priceRange: '₹2L–₹25L per project',
    ctaLabel: 'Build an Agent',
  },
  {
    slug: 'automation',
    icon: '⚡',
    category: 'TIER 1–2',
    title: 'Workflow Automation',
    tagline: 'Connect your tools. Eliminate manual work.',
    description: 'We design and build automation workflows using n8n and APIs that connect your CRM, email, WhatsApp, database, spreadsheets, and payment systems — so your team stops doing repetitive work and starts focusing on growth.',
    deliverables: [
      'Automation architecture and workflow design',
      'n8n workflow build and deployment',
      'API integrations (Razorpay, GST, Sheets, CRM, etc.)',
      'Error handling, retries, and monitoring',
      'Training and documentation',
    ],
    tech: ['n8n', 'REST APIs', 'Webhooks', 'Google Sheets', 'Razorpay', 'Supabase'],
    priceRange: '₹1.5L–₹10L + monthly retainer',
    ctaLabel: 'Automate Your Business',
  },
  {
    slug: 'web-development',
    icon: '🌐',
    category: 'TIER 1–2',
    title: 'Web Development',
    tagline: 'Fast, modern websites and SaaS platforms.',
    description: 'We build high-performance websites, web applications, and SaaS platforms using Next.js and modern web standards. Every project is mobile-first, SEO-ready, and designed to convert visitors into clients.',
    deliverables: [
      'Custom design system and UI/UX',
      'Next.js / React web application',
      'Backend APIs and database integration',
      'Payment integration (Razorpay)',
      'Deployment on Vercel + Supabase',
      'SEO optimization and analytics setup',
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Vercel', 'Razorpay', 'Framer Motion'],
    priceRange: '₹50K–₹15L per project',
    ctaLabel: 'Start Your Project',
  },
  {
    slug: 'seo-geo',
    icon: '📈',
    category: 'TIER 1',
    title: 'SEO / GEO Optimization',
    tagline: 'Get found by search engines and AI systems.',
    description: 'We optimize your online presence for both traditional search engines (Google) and AI-powered answer engines (ChatGPT, Gemini, Perplexity). GEO — Generative Engine Optimization — is the new SEO, and we are ahead of the curve.',
    deliverables: [
      'Technical SEO audit and implementation',
      'GEO strategy — AI engine citation building',
      'Google Business Profile setup and management',
      'Content strategy for search and AI visibility',
      'Monthly reporting and optimization',
    ],
    tech: ['Google Search Console', 'GMB API', 'Structured Data', 'Core Web Vitals', 'AI Citations'],
    priceRange: '₹5K–₹1L/month',
    ctaLabel: 'Improve Your Rankings',
  },
];
