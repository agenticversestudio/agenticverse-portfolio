'use client';

import { motion, useReducedMotion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className={styles.hero} id="top">
      <div className={styles.glow} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <motion.span className={`eyebrow ${styles.eyebrow}`} {...rise(0.1)}>
          AI-first tech studio · India
        </motion.span>

        <motion.h1 className={styles.headline} {...rise(0.2)}>
          We build AI agents that never <span className="accent">sleep</span>.
        </motion.h1>

        <motion.p className={styles.sub} {...rise(0.3)}>
          AgenticVerse is an AI-first studio engineering autonomous agents,
          automation workflows, and full-stack products — systems that keep
          working long after the workday ends.
        </motion.p>

        <motion.div className={styles.actions} {...rise(0.45)}>
          <a href="#contact" className={`btn-primary ${styles.cta}`}>
            Start a project
          </a>
          <a href="#work" className={`btn-secondary ${styles.cta}`}>
            View our work
          </a>
        </motion.div>

        <motion.p className={styles.trust} {...rise(0.55)}>
          10+ years · India &amp; global
        </motion.p>
      </div>
    </section>
  );
}
