'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './Work.module.css';

export default function Work() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : reduce ? undefined : { opacity: 0, y: 24 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section ref={ref} className={`${styles.work} section`} id="work">
      <div className="container">
        <motion.p className="eyebrow" {...rise(0)}>
          Work
        </motion.p>
        <motion.h2 className={styles.heading} {...rise(0.1)}>
          Building in <span className="accent">public</span>.
        </motion.h2>
        <motion.p className={styles.intro} {...rise(0.2)}>
          We&apos;re early — and we&apos;d rather show real work than inflated numbers.
          Here&apos;s what&apos;s shipped. More lands as it goes live.
        </motion.p>

        <div className={styles.grid}>
          <motion.a
            href="https://agenticverse.in"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.card}
            {...rise(0.3)}
          >
            <span className={styles.cardTag}>Portfolio · Next.js</span>
            <h3 className={styles.cardTitle}>AgenticVerse.in</h3>
            <p className={styles.cardDesc}>
              The site you&apos;re reading — designed and built in-house with Next.js,
              TypeScript, Framer Motion, and a custom editorial design system. No template.
            </p>
            <span className={styles.cardLink}>
              Visit site
              <span aria-hidden="true" className={styles.arrow}>↗</span>
            </span>
          </motion.a>

          <motion.div className={styles.soon} {...rise(0.4)}>
            <span className={styles.soonLabel}>In progress</span>
            <p className={styles.soonTitle}>More work shipping soon</p>
            <p className={styles.soonDesc}>
              New agents, automations, and products appear here as they go live.
              We build in public — no placeholders, no vapor.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
