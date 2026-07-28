'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background grid */}
      <div className={styles.grid} aria-hidden />

      <div className={`container ${styles.inner}`}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">AI &bull; AUTOMATION &bull; SOFTWARE</span>

          <h1 className={styles.headline}>
            Building <span className="accent">Intelligent</span> Systems
            <br />
            For The Next Generation
            <br />
            of Business
          </h1>

          <p className={styles.sub}>
            AgenticVerse builds AI agents, automation systems, websites
            and scalable software products that work 24/7.
          </p>

          <div className={styles.actions}>
            <Link href="/contact" className="btn-primary">Start a Project &rarr;</Link>
            <Link href="/marketplace" className="btn-secondary">Explore Marketplace</Link>
          </div>

          <div className={styles.trust}>
            <span className={styles.trustLabel}>Built for</span>
            {['Businesses', 'Creators', 'Enterprises'].map(t => (
              <span key={t} className={styles.trustChip}>{t}</span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
        >
          <div className={styles.osCard}>
            <div className={styles.osHeader}>
              <div className={styles.osDots}>
                <span /><span /><span />
              </div>
              <span className={styles.osTitle}>AGENTICVERSE OS</span>
            </div>
            <div className={styles.osFlow}>
              {[
                { icon: '🤖', label: 'AI Agent', color: 'var(--c-orange)' },
                { icon: '⚡', label: 'Automation', color: '#a78bfa' },
                { icon: '🛠️', label: 'Business System', color: '#34d399' },
                { icon: '📈', label: 'Revenue', color: '#60a5fa' },
              ].map((step, i) => (
                <div key={step.label}>
                  <motion.div
                    className={styles.flowStep}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                  >
                    <span className={styles.flowIcon}>{step.icon}</span>
                    <span className={styles.flowLabel} style={{ color: step.color }}>{step.label}</span>
                  </motion.div>
                  {i < 3 && <div className={styles.flowArrow}>&darr;</div>}
                </div>
              ))}
            </div>
            <div className={styles.osBadge}>Powered by AI &bull; 24/7</div>
          </div>

          {/* Floating accent badges */}
          <motion.div
            className={`${styles.floatBadge} ${styles.floatBadge1}`}
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className={styles.dot} style={{ background: '#34d399' }} />AI Agents Active
          </motion.div>
          <motion.div
            className={`${styles.floatBadge} ${styles.floatBadge2}`}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <span className={styles.dot} style={{ background: 'var(--c-orange)' }} />n8n Workflows Running
          </motion.div>
        </motion.div>
      </div>

      <div className={styles.scrollHint} aria-hidden>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M10 4v12M5 11l5 5 5-5" stroke="var(--c-ash)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
