'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import styles from './ToolsPreview.module.css';

const tools = [
  { icon: '✍️', title: 'AI Content Writer', desc: 'Generate Instagram captions, LinkedIn posts, and video scripts in seconds.', tag: 'Content', soon: false },
  { icon: '🎨', title: 'Business Name Generator', desc: 'Find the perfect brand name using AI — domain-available, niche-targeted.', tag: 'Business', soon: false },
  { icon: '📊', title: 'GEO Audit Tool', desc: 'Check if your brand is visible on AI search engines like ChatGPT and Gemini.', tag: 'SEO / GEO', soon: true },
];

export default function ToolsPreview() {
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
          <span className="eyebrow">Free Tools</span>
          <h2 className={styles.title}>
            Try <span className="accent">AgenticVerse</span> before you build with us.
          </h2>
          <p className={styles.sub}>Useful AI utilities for creators, marketers, and businesses. Free to use.</p>
        </motion.div>

        <div className={styles.grid}>
          {tools.map((tool, i) => (
            <motion.div
              key={tool.title}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <div className={styles.cardTop}>
                <span className={styles.icon}>{tool.icon}</span>
                <span className={styles.tag}>{tool.tag}</span>
              </div>
              <h3 className={styles.cardTitle}>{tool.title}</h3>
              <p className={styles.cardDesc}>{tool.desc}</p>
              {tool.soon ? (
                <span className={styles.soon}>Coming Soon</span>
              ) : (
                <Link href="/tools" className={styles.tryBtn}>Try Free &rarr;</Link>
              )}
            </motion.div>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/tools" className="btn-secondary">Explore All Tools &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
