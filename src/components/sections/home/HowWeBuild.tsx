'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import styles from './HowWeBuild.module.css';

const steps = [
  { num: '01', title: 'Discover', desc: 'We start by understanding your business problem, existing tools, and goals — no assumption, no guesswork.' },
  { num: '02', title: 'Design', desc: 'Architecture first. We design the system structure, data flows, AI agent roles, and UX before writing a single line of code.' },
  { num: '03', title: 'Build', desc: 'Development with real code, real integrations, and real testing — no placeholders, no fake demos.' },
  { num: '04', title: 'Deploy', desc: 'Production deployment on your infrastructure — Vercel, Render, Google Cloud, or self-hosted on your terms.' },
  { num: '05', title: 'Optimize', desc: 'Post-launch monitoring, iteration based on real usage data, and continuous improvement.' },
];

export default function HowWeBuild() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.layout}>
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="eyebrow">Our Process</span>
            <h2 className={styles.title}>
              How we <span className="accent">build</span>.
            </h2>
            <p className={styles.sub}>
              Every project follows the same disciplined process — from discovery to production. No shortcuts.
            </p>
          </motion.div>

          <div className={styles.steps}>
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                className={styles.step}
                initial={{ opacity: 0, x: 32 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              >
                <div className={styles.stepLeft}>
                  <span className={styles.stepNum}>{step.num}</span>
                  {i < steps.length - 1 && <div className={styles.line} />}
                </div>
                <div className={styles.stepContent}>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepDesc}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
