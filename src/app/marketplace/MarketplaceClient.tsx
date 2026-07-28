'use client';
import { useState } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/sections/shared/ProductCard';
import FilterTabs from '@/components/ui/FilterTabs';
import { products } from '@/lib/products';
import styles from './marketplace.module.css';

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'SaaS', value: 'saas' },
  { label: 'AI Agents', value: 'ai-agent' },
  { label: 'Automation', value: 'automation' },
  { label: 'Business Systems', value: 'business-system' },
];

const comingSoon = [
  { name: 'GEO Ranker Suite', tagline: 'Track your brand citations on AI search engines like ChatGPT, Gemini, and Perplexity.', category: 'SaaS', icon: '📊' },
  { name: 'ClinicOS', tagline: 'WhatsApp OPD booking and patient management for clinics and hospitals.', category: 'Business System', icon: '🏥' },
  { name: 'n8n Templates Pack', tagline: '50+ ready-to-deploy n8n automation templates for common business workflows.', category: 'Automation', icon: '⚡' },
];

export default function MarketplacePage() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? products : products.filter(p => p.category === active);

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">AgenticVerse Marketplace</span>
          <h1 className={styles.h1}>
            Software built by <span className="accent">AgenticVerse</span>.
          </h1>
          <p className={styles.sub}>
            Ready-to-deploy AI tools, business operating systems, and automation products.
            Buy once or subscribe monthly.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className={`section ${styles.products}`}>
        <div className="container">
          <div className={styles.filterRow}>
            <FilterTabs tabs={tabs} active={active} onChange={setActive} />
            <span className={styles.count}>{filtered.length} product{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <div className={styles.grid}>
            {filtered.map(product => (
              <ProductCard key={product.slug} product={product} />
            ))}
            {filtered.length === 0 && (
              <p className={styles.empty}>No products in this category yet. Check back soon.</p>
            )}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className={`section ${styles.comingSoonSection}`}>
        <div className="container">
          <h2 className={styles.soonTitle}>
            Coming <span className="accent">Soon</span>
          </h2>
          <p className={styles.soonSub}>Products in development. Join the waitlist to get early access.</p>
          <div className={styles.soonGrid}>
            {comingSoon.map(p => (
              <div key={p.name} className={styles.soonCard}>
                <span className={styles.soonIcon}>{p.icon}</span>
                <div>
                  <div className={styles.soonMeta}>{p.category}</div>
                  <h3 className={styles.soonName}>{p.name}</h3>
                  <p className={styles.soonTagline}>{p.tagline}</p>
                </div>
                <Link href="/contact" className={styles.waitlistBtn}>Join Waitlist &rarr;</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaBand}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Need a custom product built for your business?</h2>
          <p className={styles.ctaSub}>We also build bespoke AI systems, SaaS platforms, and automation solutions tailored to your exact requirements.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn-primary">Start a Custom Build &rarr;</Link>
            <Link href="/services" className="btn-secondary">View Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
