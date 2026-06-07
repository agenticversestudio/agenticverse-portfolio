'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './Stats.module.css';

const STATS = [
  {
    value: '10+',
    label: 'Years of Experience',
    desc: 'Building digital products since 2016',
  },
  {
    value: '20+',
    label: 'Projects Delivered',
    desc: 'Across India and international clients',
  },
  {
    value: '5+',
    label: 'AI Agents Running',
    desc: 'Live in production, 24/7',
  },
  {
    value: '100%',
    label: 'Client Retention',
    desc: 'Every client stays for more',
  },
];

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className={styles.stats}>
      <div className="container">
        <div className={styles.grid}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className={styles.item}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className={`${styles.value} gradient-text`}>{s.value}</span>
              <span className={styles.label}>{s.label}</span>
              <span className={styles.desc}>{s.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
