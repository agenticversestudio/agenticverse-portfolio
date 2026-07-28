'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import styles from './ServicesGrid.module.css';

const services = [
  { icon: '🤖', title: 'AI Agents', desc: 'Custom intelligent agents for lead capture, support, booking, and internal operations.', href: '/services#ai-agents' },
  { icon: '⚡', title: 'Automation', desc: 'n8n workflows that connect your CRM, email, WhatsApp, database, and payment tools.', href: '/services#automation' },
  { icon: '🌐', title: 'Web Development', desc: 'Next.js web apps, SaaS platforms, and business portals built for performance and conversion.', href: '/services#web-development' },
  { icon: '📈', title: 'SEO / GEO', desc: 'Search engine optimization plus AI engine visibility — get found where your customers look.', href: '/services#seo-geo' },
];

export default function ServicesGrid() {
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
          <span className="eyebrow">Services</span>
          <h2 className={styles.title}>
            We build systems that do more
            <br />than just <span className="accent">look good</span>.
          </h2>
        </motion.div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <Link href={s.href} className={styles.card}>
                <span className={styles.icon}>{s.icon}</span>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardDesc}>{s.desc}</p>
                <span className={styles.more}>Learn More &rarr;</span>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/services" className="btn-secondary">View All Services &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
