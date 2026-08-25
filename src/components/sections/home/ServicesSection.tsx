'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { Cpu, Workflow, Globe, ArrowRight } from 'lucide-react';
import styles from './ServicesSection.module.css';

const SERVICES = [
  {
    icon:     <Cpu size={28} />,
    color:    'violet',
    number:   '01',
    title:    'Custom AI Agents & Automation',
    tagline:  'Never hire for repetitive work again.',
    desc:     'I build n8n workflows, multi-agent AI systems, and autonomous pipelines that handle lead qualification, content creation, customer service, and data processing — 24/7 without salary.',
    examples: ['Lead Qualification AI', 'Content Factory (n8n)', 'WhatsApp AI Bot', 'CRM Automation'],
    price:    '₹1.5L – ₹10L + ₹25K–1L/mo retainer',
    href:     '/services#ai-agents',
  },
  {
    icon:     <Globe size={28} />,
    color:    'orange',
    number:   '02',
    title:    'Custom Software & Web Platforms',
    tagline:  'Every business deserves custom software.',
    desc:     'Full-stack web applications, SaaS platforms, booking systems, ERPs, admin dashboards — built from scratch using the exact tech stack your business needs. Not templates. Not WordPress.',
    examples: ['Hotel Booking Engine', 'Inventory ERP', 'AI SaaS Platform', 'Multi-tenant Software'],
    price:    '₹2L – ₹25L per project',
    href:     '/services#software',
  },
  {
    icon:     <Workflow size={28} />,
    color:    'emerald',
    number:   '03',
    title:    'Growth Tech — Web + SEO + GEO',
    tagline:  'Get found. Convert visitors. Grow.',
    desc:     'Premium website design with Next.js, SEO architecture, and GEO optimization so your business shows up on Google AND AI search engines like ChatGPT, Gemini, and Perplexity.',
    examples: ['Next.js Agency Site', 'SEO Foundation', 'GEO Content Strategy', 'AI Search Visibility'],
    price:    '₹50K – ₹2L site + ₹15K–50K/mo SEO',
    href:     '/services#growth',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className={styles.section} id="services" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow eyebrow-ash">What I Build For You</span>
          <h2 className={styles.title}>
            Three ways to <span className="accent">work</span> together.
          </h2>
          <p className={styles.sub}>
            Pick the engagement that matches your problem. All come with real code,
            direct access to Jaggu, and honest timelines.
          </p>
        </motion.div>

        <div className={styles.servicesGrid}>
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.number}
              className={`${styles.serviceCard} ${styles[`card-${s.color}`]}`}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.cardHeader}>
                <span className={styles.number}>{s.number}</span>
                <div className={`${styles.iconWrap} ${styles[`icon-${s.color}`]}`}>
                  {s.icon}
                </div>
              </div>

              <h3 className={styles.serviceTitle}>{s.title}</h3>
              <p className={styles.tagline}>{s.tagline}</p>
              <p className={styles.desc}>{s.desc}</p>

              <div className={styles.examples}>
                {s.examples.map((ex) => (
                  <span key={ex} className={styles.exampleChip}>↳ {ex}</span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <span className={styles.price}>{s.price}</span>
                <Link href={s.href} className={styles.learnMore}>
                  Learn more <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.footerNote}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p className={styles.footerText}>
            Not sure what you need?{' '}
            <a href="mailto:agenticversestudio@gmail.com" className={styles.footerLink}>
              Email Jaggu directly
            </a>
            {' '}— I&apos;ll tell you honestly what fits your problem and budget.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
