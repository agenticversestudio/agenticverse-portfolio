'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './CaseStudies.module.css';

const CASES = [
  {
    tag: 'AI Agent',
    metric: '90% automated',
    title: 'Sambalpuriverse AI Agent',
    desc: 'Multilingual AI agent for cultural tourism — answers queries in Sambalpuri, Hindi, and English 24/7. Handles 12,000+ queries per month with zero human intervention.',
    tech: ['n8n', 'Python', 'WhatsApp API', 'OpenAI'],
    featured: true,
  },
  {
    tag: 'Content Automation',
    metric: '40h / month saved',
    title: 'Content Generation Machine',
    desc: 'n8n workflow that generates, edits, and schedules 30+ social posts per week from a single brief. Fully automated, brand-consistent output.',
    tech: ['n8n', 'OpenAI', 'WordPress'],
    featured: false,
  },
  {
    tag: 'SaaS Product',
    metric: 'Live Product',
    title: 'HotelOS',
    desc: 'Full-stack hotel management system with AI-powered pricing, booking automation, and real-time reporting built for independent hotels.',
    tech: ['Next.js', 'Supabase', 'Stripe'],
    featured: false,
  },
];

export default function CaseStudies() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className={`${styles.section} section`} id="work">
      <div className="container">
        <motion.p
          className={styles.eyebrow}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.5 }}
        >
          Proven Results
        </motion.p>
        <motion.h2
          className={styles.heading}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Work That <span className="gradient-text">Speaks</span>
        </motion.h2>

        <div className={styles.bento}>
          {CASES.map((c, i) => (
            <motion.div
              key={c.title}
              className={`${styles.card} ${c.featured ? styles.featured : ''}`}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.1 }}
            >
              <div className={styles.cardTop}>
                <span className={styles.tag}>{c.tag}</span>
                <span className={styles.metric}>{c.metric}</span>
              </div>
              <h3 className={styles.title}>{c.title}</h3>
              <p className={styles.desc}>{c.desc}</p>
              <div className={styles.techRow}>
                {c.tech.map((t) => (
                  <span key={t} className={styles.techTag}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
