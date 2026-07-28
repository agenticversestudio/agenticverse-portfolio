'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './WhatWeAre.module.css';

const pillars = [
  {
    icon: '🤖',
    title: 'AI Agents',
    description: 'Intelligent autonomous workers that handle business operations, customer support, lead qualification, and content — 24/7, without human intervention.',
  },
  {
    icon: '⚡',
    title: 'Automation',
    description: 'n8n-powered workflows that connect your tools, APIs, and data systems — eliminating manual work and human error from your operations.',
  },
  {
    icon: '🛠️',
    title: 'Software',
    description: 'High-performance web applications, SaaS platforms, and business systems built with Next.js, Supabase, and modern web technologies.',
  },
];

export default function WhatWeAre() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className={`section ${styles.section}`}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">What We Build</span>
          <h2 className={styles.title}>
            Not an agency.
            <br />
            A technology <span className="accent">company</span>.
          </h2>
          <p className={styles.sub}>
            AgenticVerse is an AI-first technology company building intelligent software, automation systems, and digital products — not just websites.
          </p>
        </motion.div>

        <div className={styles.pillars}>
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              className={styles.pillar}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
            >
              <span className={styles.icon}>{p.icon}</span>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarDesc}>{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
