'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { caseStudies } from '@/lib/portfolio';
import styles from './PortfolioPreview.module.css';

export default function PortfolioPreview() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const featured = caseStudies.find(c => c.featured);
  const rest = caseStudies.filter(c => !c.featured).slice(0, 2);

  return (
    <section ref={ref} className="section">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Selected Work</span>
          <h2 className={styles.title}>
            We don&apos;t just build websites.
            <br />
            We build <span className="accent">systems</span>.
          </h2>
        </motion.div>

        <div className={styles.layout}>
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Link href={`/portfolio/${featured.slug}`} className={styles.featuredCard}>
                <div className={styles.featuredImage}>
                  <span className={styles.featuredEmoji}>📊</span>
                </div>
                <div className={styles.featuredContent}>
                  <div className={styles.cardMeta}>
                    <span className="eyebrow">{featured.industry}</span>
                  </div>
                  <h3 className={styles.featuredTitle}>{featured.title}</h3>
                  <p className={styles.featuredDesc}>{featured.tagline}</p>
                  <div className={styles.tags}>
                    {featured.categories.map(c => <span key={c} className={styles.tag}>{c}</span>)}
                  </div>
                  <span className={styles.viewMore}>View Case Study &rarr;</span>
                </div>
              </Link>
            </motion.div>
          )}

          <div className={styles.restGrid}>
            {rest.map((cs, i) => (
              <motion.div
                key={cs.slug}
                initial={{ opacity: 0, y: 32 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                className={styles.restWrapper}
              >
                <Link href={`/portfolio/${cs.slug}`} className={styles.restCard}>
                  <span className={styles.restEmoji}>🛠️</span>
                  <h3 className={styles.restTitle}>{cs.title}</h3>
                  <p className={styles.restDesc}>{cs.tagline}</p>
                  <span className={styles.viewMore}>View &rarr;</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className={styles.cta}>
          <Link href="/portfolio" className="btn-secondary">View All Work &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
