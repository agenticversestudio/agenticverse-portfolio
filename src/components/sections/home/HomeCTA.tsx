'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './HomeCTA.module.css';

export default function HomeCTA() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow" style={{ color: '#fff' }}>Get Started</span>
          <h2 className={styles.title}>
            Have a business problem?
            <br />
            Let&apos;s build the solution.
          </h2>
          <p className={styles.subtext}>
            Tell us what&apos;s slowing your business down. We&apos;ll figure out what can be automated, improved or built.
          </p>

          <div className={styles.actions}>
            <Link href="/contact" className="btn-primary" style={{ background: '#fff', color: '#000' }}>
              Start a Project &rarr;
            </Link>
            <Link href="/portfolio" className="btn-secondary" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#fff' }}>
              Explore Our Work
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
