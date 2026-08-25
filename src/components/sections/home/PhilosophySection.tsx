'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './PhilosophySection.module.css';

const PILLARS = [
  {
    emoji: '🎯',
    title: 'Every business deserves custom software',
    desc:  'Templates make everyone look the same. I build from scratch — systems that reflect exactly how your business thinks and operates.',
  },
  {
    emoji: '⚡',
    title: 'AI-first from day 1, not bolted on later',
    desc:  'I don\'t add AI as a feature. I architect systems where AI is the operating layer — making decisions, automating workflows, and improving over time.',
  },
  {
    emoji: '🚀',
    title: 'Ship fast, iterate forever',
    desc:  'A working system in 2 weeks beats a perfect system in 2 years. I build lean, deploy early, and evolve based on real usage — not assumptions.',
  },
  {
    emoji: '🔥',
    title: 'One founder. 10x output.',
    desc:  'AI tools give me superhuman leverage. Where agencies charge ₹50L for a 6-month project, I deliver the same quality in weeks — because I\'ve internalized the AI workflow most companies are still learning.',
  },
];

export default function PhilosophySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        <div className={styles.inner}>
          {/* Left: The statement */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow eyebrow-ash">Philosophy</span>
            <h2 className={styles.title}>
              Why I build<br />the way I <span className="accent">build.</span>
            </h2>
            <p className={styles.quote}>
              &ldquo;I&apos;m not a freelancer who codes. I&apos;m a product engineer who happens
              to be his own client — building a portfolio of real, working systems,
              not just websites.&rdquo;
            </p>
            <p className={styles.signedBy}>— Jaggu, Founder</p>
            <div className={styles.experiencePill}>
              <span className={styles.expNumber}>10</span>
              <div>
                <span className={styles.expLabel}>Years of craft</span>
                <span className={styles.expSub}>Since 2016 · Still learning every day</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Pillars */}
          <div className={styles.pillars}>
            {PILLARS.map((p, i) => (
              <motion.div
                key={p.title}
                className={styles.pillar}
                initial={{ opacity: 0, x: 24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className={styles.pillarEmoji}>{p.emoji}</span>
                <div>
                  <h4 className={styles.pillarTitle}>{p.title}</h4>
                  <p className={styles.pillarDesc}>{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
