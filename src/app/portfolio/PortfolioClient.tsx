'use client';
import { useState } from 'react';
import Link from 'next/link';
import { caseStudies, categoryLabels, type PortfolioCategory } from '@/lib/portfolio';
import FilterTabs from '@/components/ui/FilterTabs';
import styles from './portfolio.module.css';

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'Software', value: 'software' },
  { label: 'Automation', value: 'automation' },
  { label: 'AI', value: 'ai' },
  { label: 'Websites', value: 'website' },
];

export default function PortfolioClient() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all'
    ? caseStudies
    : caseStudies.filter(c => c.categories.includes(active as PortfolioCategory));

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Selected Work</span>
          <h1 className={styles.h1}>
            We build systems.
            <br />
            <span className="accent">Here's the proof</span>.
          </h1>
          <p className={styles.sub}>
            Real projects. Real results. No placeholder case studies.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.filterRow}>
            <FilterTabs tabs={tabs} active={active} onChange={setActive} />
            <span className={styles.count}>{filtered.length} project{filtered.length !== 1 ? 's' : ''}</span>
          </div>
          <div className={styles.grid}>
            {filtered.map(cs => (
              <Link key={cs.slug} href={`/portfolio/${cs.slug}`} className={`${styles.card} ${cs.featured ? styles.featured : ''}`}>
                <div className={styles.cardImage}>
                  <span className={styles.cardEmoji}>📊</span>
                  {cs.featured && <span className={styles.featuredBadge}>Featured</span>}
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.cardMeta}>
                    <span className={styles.industry}>{cs.industry}</span>
                    <span className={styles.timeline}>{cs.timeline}</span>
                  </div>
                  <h2 className={styles.cardTitle}>{cs.title}</h2>
                  <p className={styles.cardTagline}>{cs.tagline}</p>
                  <div className={styles.cats}>
                    {cs.categories.map(c => <span key={c} className={styles.cat}>{categoryLabels[c]}</span>)}
                  </div>
                  <div className={styles.results}>
                    {cs.results.slice(0, 2).map(r => (
                      <div key={r.metric} className={styles.result}>
                        <span className={styles.resultVal}>{r.value}</span>
                        <span className={styles.resultMetric}>{r.metric}</span>
                      </div>
                    ))}
                  </div>
                  <span className={styles.cta}>View Case Study &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className={styles.empty}>No projects in this category yet.</p>
          )}
        </div>
      </section>

      <section className={styles.ctaBand}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Your project could be next.</h2>
          <p className={styles.ctaSub}>Let's build something worth showing in a case study.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn-primary">Start a Project &rarr;</Link>
            <Link href="/services" className="btn-secondary">View Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
