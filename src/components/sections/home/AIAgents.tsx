'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import styles from './AIAgents.module.css';

const agents = [
  { icon: '👤', title: 'Sales Agent', desc: 'Qualifies leads, answers inquiries, and books meetings automatically.' },
  { icon: '✍️', title: 'Content Agent', desc: 'Researches topics, writes posts, and schedules content across platforms.' },
  { icon: '🎧', title: 'Support Agent', desc: 'Handles customer FAQs, ticket triage, and escalations 24/7.' },
  { icon: '🗓️', title: 'Booking Agent', desc: 'Manages appointments, reminders, and calendar sync automatically.' },
  { icon: '⚙️', title: 'Operations Agent', desc: 'Monitors systems, triggers workflows, and sends alerts in real-time.' },
  { icon: '📊', title: 'Analytics Agent', desc: 'Collects data, generates reports, and surfaces business insights daily.' },
];

export default function AIAgents() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="section">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">AI Agents</span>
          <h2 className={styles.title}>
            Don&apos;t just use AI.
            <br />
            Deploy <span className="accent">intelligent workers</span>.
          </h2>
          <p className={styles.sub}>
            We build custom AI agents that perceive, decide, and act on behalf of your business —
            handling real work, not just answering questions.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {agents.map((agent, i) => (
            <motion.div
              key={agent.title}
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
            >
              <span className={styles.icon}>{agent.icon}</span>
              <h3 className={styles.cardTitle}>{agent.title}</h3>
              <p className={styles.cardDesc}>{agent.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.cta}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
        >
          <Link href="/contact" className="btn-primary">Build an Agent &rarr;</Link>
          <Link href="/services#ai-agents" className="btn-secondary">Learn More</Link>
        </motion.div>
      </div>
    </section>
  );
}
