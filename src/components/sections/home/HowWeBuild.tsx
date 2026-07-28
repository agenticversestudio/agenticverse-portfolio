'use client';

import { motion } from 'framer-motion';
import styles from './HowWeBuild.module.css';

export default function HowWeBuild() {
  const steps = [
    {
      num: '01',
      title: 'Discover',
      desc: 'Understand your business, users and bottleneck problem.',
    },
    {
      num: '02',
      title: 'Design',
      desc: 'Plan the experience and system architecture before writing code.',
    },
    {
      num: '03',
      title: 'Build',
      desc: 'Develop the software, automation workflow or custom AI solution.',
    },
    {
      num: '04',
      title: 'Launch',
      desc: 'Test, deploy, and connect everything with your existing tools.',
    },
    {
      num: '05',
      title: 'Grow',
      desc: 'Monitor agent logs, improve prompts, and scale operations.',
    },
  ];

  return (
    <section className={styles.processSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Execution Journey</span>
          <h2 className={styles.title}>From idea to working system.</h2>
          <p className={styles.subtext}>
            Our linear five-step pipeline to transform operational problems into digital solutions.
          </p>
        </div>

        {/* Horizontal Timeline Visual */}
        <div className={styles.timelineContainer}>
          <div className={styles.progressLine} aria-hidden />

          <div className={styles.stepsWrapper}>
            {steps.map((step, index) => (
              <motion.div
                key={step.num}
                className={styles.stepNode}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className={styles.nodeIndicator}>
                  <span className={styles.nodeCircle}>{step.num}</span>
                </div>
                <div className={styles.nodeContent}>
                  <h3 className={styles.nodeTitle}>{step.title}</h3>
                  <p className={styles.nodeDesc}>{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
