'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import styles from './TechArsenal.module.css';

const TECH_GROUPS = [
  {
    label: 'Frontend',
    items: ['Next.js', 'React', 'TypeScript', 'Vanilla CSS', 'Tailwind', 'Framer Motion'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'Prisma', 'REST APIs'],
  },
  {
    label: 'Database',
    items: ['PostgreSQL', 'MySQL', 'Supabase', 'Google Sheets', 'Redis'],
  },
  {
    label: 'AI & Agents',
    items: ['Claude (Anthropic)', 'GPT-4o', 'Gemini', 'OpenRouter', 'n8n Agents', 'MCP'],
  },
  {
    label: 'Automation',
    items: ['n8n', 'WhatsApp API', 'Email (SMTP)', 'Webhooks', 'Google Apps Script'],
  },
  {
    label: 'Infrastructure',
    items: ['Docker', 'Vercel', 'Hostinger VPS', 'Render', 'Nginx', 'GitHub'],
  },
  {
    label: 'Payments & Comms',
    items: ['Razorpay', 'Cashfree', 'WhatsApp Cloud', 'Supabase Auth'],
  },
];

const STATS = [
  { val: '10+',  label: 'Years Building',       sub: 'Since 2016' },
  { val: '12+',  label: 'Systems Shipped',       sub: 'Real production systems' },
  { val: '7',    label: 'Tech Layers Mastered',  sub: 'Full-stack to AI infra' },
  { val: '₹0',   label: 'VC Funding',            sub: 'Bootstrapped — solo' },
];

export default function TechArsenal() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow eyebrow-violet">Tech Arsenal</span>
          <h2 className={styles.title}>
            The <span className="accent-violet">tools</span> of the empire.
          </h2>
        </motion.div>

        {/* Tech groups */}
        <motion.div
          className={styles.groups}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {TECH_GROUPS.map((group, gi) => (
            <div key={group.label} className={styles.group}>
              <span className={styles.groupLabel}>{group.label}</span>
              <div className={styles.chips}>
                {group.items.map((item, ii) => (
                  <motion.span
                    key={item}
                    className={styles.chip}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{
                      duration: 0.3,
                      delay: 0.15 + gi * 0.06 + ii * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          className={styles.statsRow}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {STATS.map(({ val, label, sub }) => (
            <div key={label} className={styles.stat}>
              <span className={styles.statVal}>{val}</span>
              <span className={styles.statLabel}>{label}</span>
              <span className={styles.statSub}>{sub}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
