'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './Stats.module.css';

const STATS = [
  {
    value: '10+',
    label: 'Years building',
    desc: 'Shipping digital products since 2016.',
  },
  {
    value: '2',
    label: 'Specialist wings',
    desc: 'Antigravity (tech) + Graficverse (creative).',
  },
  {
    value: '24/7',
    label: 'Always on',
    desc: 'Agents and automations that never sleep.',
  },
];

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  return (
    <section ref={ref} className={styles.stats}>
      <div className="container">
        <div className={styles.grid}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className={styles.item}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : reduce ? undefined : { opacity: 0, y: 24 }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={styles.value}>{s.value}</span>
              <span className={styles.label}>{s.label}</span>
              <span className={styles.desc}>{s.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
