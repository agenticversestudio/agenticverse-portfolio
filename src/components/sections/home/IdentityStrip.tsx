'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Brain, Layers } from 'lucide-react';
import styles from './IdentityStrip.module.css';

const IDENTITIES = [
  {
    icon:  <Code2 size={28} />,
    color: 'orange',
    title: 'Vibe Coder',
    desc:  'I write code the way musicians jam — fast, instinctive, AI-assisted. Where others take months, I ship in days.',
    tags:  ['Next.js', 'Python', 'TypeScript', 'Node.js'],
  },
  {
    icon:  <Brain size={28} />,
    color: 'violet',
    title: 'AI Architect',
    desc:  'Building n8n workflows, multi-agent systems, and AI-powered platforms that automate entire business operations.',
    tags:  ['n8n', 'Claude', 'Gemini', 'GPT-4'],
  },
  {
    icon:  <Layers size={28} />,
    color: 'emerald',
    title: 'Empire Builder',
    desc:  'Not just freelancing. Building a portfolio of SaaS products and an AI agency that runs 24/7 without me.',
    tags:  ['AgenticVerse', 'Graficverse', '12 Systems', 'Growing'],
  },
];

export default function IdentityStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={styles.section} id="identity" ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          {IDENTITIES.map((item, i) => (
            <motion.div
              key={item.title}
              className={`${styles.card} ${styles[`card-${item.color}`]}`}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={`${styles.iconWrap} ${styles[`icon-${item.color}`]}`}>
                {item.icon}
              </div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.desc}</p>
              <div className={styles.techTags}>
                {item.tags.map((t) => (
                  <span key={t} className={`${styles.techTag} ${styles[`tag-${item.color}`]}`}>{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
