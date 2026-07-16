import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Services — AgenticVerse',
  description:
    'AI agents, automation, full-stack SaaS, and growth services — with real, upfront pricing. Foundation services for cash flow, premium projects for scale.',
};

interface Service {
  title: string;
  price: string;
  priceNote?: string;
  desc: string;
}

const TIER_1: Service[] = [
  {
    title: 'SEO + GEO Optimization',
    price: '₹15K – ₹50K',
    priceNote: '/month',
    desc: 'Search and generative-engine optimization so people and AI answer engines both find you.',
  },
  {
    title: 'GMB Setup & Management',
    price: '₹5K – ₹15K',
    priceNote: '/month',
    desc: 'Google Business Profile setup, verification, review management, weekly updates.',
  },
  {
    title: 'Social Media Marketing',
    price: '₹20K – ₹75K',
    priceNote: '/month',
    desc: 'AI-assisted content systems that keep Instagram, Facebook, and YouTube consistent and on-brand.',
  },
  {
    title: 'Website Design (Next.js)',
    price: '₹50K – ₹2L',
    priceNote: '/project',
    desc: 'Fast, modern, real business websites — no templates. Built the same way this site was.',
  },
  {
    title: 'GEO (AI Search Optimization)',
    price: '₹25K – ₹1L',
    priceNote: '/month',
    desc: 'Track and improve how your brand shows up inside AI answer engines like ChatGPT and Perplexity.',
  },
];

const TIER_2: Service[] = [
  {
    title: 'Custom AI Agent Building',
    price: '₹2L – ₹25L',
    priceNote: '/project',
    desc: 'Autonomous agents that handle support, ops, sales qualification, and research end-to-end.',
  },
  {
    title: 'n8n Workflow Automation',
    price: '₹1.5L – ₹10L',
    priceNote: '+ ₹25K–₹1L/mo',
    desc: 'Connect your tools, remove manual work, and keep the automation maintained and monitored.',
  },
  {
    title: 'Full-Stack SaaS / Dashboard',
    price: '₹3L – ₹15L',
    priceNote: '/project',
    desc: 'End-to-end products: Next.js front-ends, real databases, auth, and payments.',
  },
  {
    title: 'AI Integration (Legacy → AI)',
    price: '₹2L – ₹20L',
    priceNote: '/project',
    desc: 'Bring AI into an existing system without a rebuild — integration, not replacement.',
  },
  {
    title: '24/7 AI Customer Service',
    price: '₹1.5L – ₹8L',
    priceNote: '+ ₹50K–₹2L/mo',
    desc: 'An agent that answers, escalates, and resolves — always on, never off-shift.',
  },
];

function Grid({ items }: { items: Service[] }) {
  return (
    <div className={styles.grid}>
      {items.map((s) => (
        <article key={s.title} className={styles.card}>
          <h3 className={styles.cardTitle}>{s.title}</h3>
          <p className={styles.price}>
            {s.price}
            {s.priceNote && <span className={styles.priceNote}> {s.priceNote}</span>}
          </p>
          <p className={styles.cardDesc}>{s.desc}</p>
        </article>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      <section className={`${styles.hero} section`}>
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1 className={styles.heading}>
            Real work, real <span className="accent">pricing</span>.
          </h1>
          <p className={styles.intro}>
            No &quot;contact us for a quote&quot; games. Two tiers — foundation services
            that keep cash flow steady, and premium projects for teams ready to build
            something bigger. Indian pricing shown; foreign/international clients are
            quoted in USD on request.
          </p>
        </div>
      </section>

      <section className={`${styles.tier} section`}>
        <div className="container">
          <p className={styles.tierLabel}>Tier 1 — Foundation Services</p>
          <h2 className={styles.tierHeading}>Steady, repeatable, monthly.</h2>
          <Grid items={TIER_1} />
        </div>
      </section>

      <section className={`${styles.tier} ${styles.tierAlt} section`}>
        <div className="container">
          <p className={styles.tierLabel}>Tier 2 — Premium Projects</p>
          <h2 className={styles.tierHeading}>Deep expertise, bigger builds.</h2>
          <Grid items={TIER_2} />
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.productsNote}`}>
          <p className={styles.tierLabel}>Tier 3 — Products</p>
          <p className={styles.cardDesc}>
            Self-serve tools and SaaS products are a separate track — see{' '}
            <a href="/products" className={styles.inlineLink}>
              what&apos;s available and what&apos;s coming
            </a>
            .
          </p>
        </div>
      </section>

      <section className={`${styles.ctaSection} section`}>
        <div className="container">
          <h2 className={styles.ctaHeading}>
            Not sure which tier fits? <span className="accent">Ask us.</span>
          </h2>
          <a href="/#contact" className="btn-primary">
            Start a conversation
          </a>
        </div>
      </section>
    </>
  );
}
