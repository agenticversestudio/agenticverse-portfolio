'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import styles from './Tiers.module.css';

const tiers = [
  {
    num: '01',
    label: 'TIER 1 — CASH FLOW',
    title: 'Digital Growth',
    description: 'SEO, GEO, Google My Business, social media marketing, and high-performance websites. Fast-start services that generate monthly recurring revenue.',
    items: ['SEO + GEO Optimization', 'GMB Setup & Management', 'Social Media Marketing', 'Next.js Website Design'],
    price: '₹5K–₹75K/month',
    cta: 'Explore Services',
    href: '/services',
    color: '#60a5fa',
  },
  {
    num: '02',
    label: 'TIER 2 — PREMIUM',
    title: 'AI & Automation',
    description: 'Custom AI agents, n8n automation workflows, full-stack SaaS platforms, and AI integration for existing systems.',
    items: ['Custom AI Agents', 'n8n Workflow Automation', 'Full-Stack SaaS', 'AI System Integration'],
    price: '₹1.5L–₹25L/project',
    cta: 'Build With Us',
    href: '/contact',
    color: 'var(--c-orange)',
  },
  {
    num: '03',
    label: 'TIER 3 — PRODUCTS',
    title: 'Software Products',
    description: 'Ready-to-deploy SaaS products, business operating systems, and AI tools. Buy once or subscribe monthly.',
    items: ['HotelOS (Hotel Management)', 'Content Factory (AI Content)', 'LeadBot (WhatsApp AI)', 'GEO Ranker Suite'],
    price: '₹1K–₹15K/month',
    cta: 'Explore Products',
    href: '/marketplace',
    color: '#a78bfa',
  },
];

export default function Tiers() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="section">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Business Model</span>
          <h2 className={styles.title}>
            Three ways to work
            <br />
            with <span className="accent">AgenticVerse</span>
          </h2>
        </motion.div>

        <div className={styles.grid}>
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.num}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
              style={{ '--tier-color': tier.color } as React.CSSProperties}
            >
              <div className={styles.cardTop}>
                <div className={styles.numRow}>
                  <span className={styles.num} style={{ color: tier.color }}>{tier.num}</span>
                  <span className={styles.label}>{tier.label}</span>
                </div>
                <h3 className={styles.cardTitle}>{tier.title}</h3>
                <p className={styles.cardDesc}>{tier.description}</p>
              </div>
              <ul className={styles.items}>
                {tier.items.map(item => (
                  <li key={item} className={styles.item}>
                    <span className={styles.check} style={{ color: tier.color }}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className={styles.cardBottom}>
                <div className={styles.price}>
                  <span className={styles.priceLabel}>Starting at</span>
                  <span className={styles.priceValue}>{tier.price}</span>
                </div>
                <Link href={tier.href} className={styles.cta} style={{ color: tier.color }}>
                  {tier.cta} &rarr;
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
