'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Mail, MessageSquare } from 'lucide-react';
import styles from './EmpireCTA.module.css';

const CONTACT_OPTIONS = [
  {
    icon:  <Mail size={22} />,
    title: 'Email Jaggu',
    desc:  'Best for detailed project discussions. Reply within 24 hours.',
    href:  'mailto:agenticversestudio@gmail.com',
    label: 'agenticversestudio@gmail.com',
    color: 'orange',
  },
  {
    icon:  <MessageSquare size={22} />,
    title: 'WhatsApp',
    desc:  'Quick questions, project brief, or just to say hi.',
    href:  'https://wa.me/917077941435',
    label: 'Chat on WhatsApp',
    color: 'emerald',
  },
];

export default function EmpireCTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className={styles.section} ref={ref}>
      <div className="container">
        <motion.div
          className={styles.card}
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background glow elements */}
          <div className={styles.glow1} aria-hidden />
          <div className={styles.glow2} aria-hidden />
          <div className={styles.glow3} aria-hidden />

          <div className={styles.content}>
            <span className="eyebrow eyebrow-ash">Open for work</span>

            <h2 className={styles.headline}>
              Let&apos;s build your<br />
              <span className="gradient-text">empire</span> together.
            </h2>

            <p className={styles.sub}>
              Got a business problem that needs a real technical solution?
              A bold product idea that deserves better than a template?
              Tell me about it — I&apos;ll tell you honestly if and how we can build it.
            </p>

            <div className={styles.contactGrid}>
              {CONTACT_OPTIONS.map((opt) => (
                <a
                  key={opt.title}
                  href={opt.href}
                  target={opt.href.startsWith('http') ? '_blank' : undefined}
                  rel={opt.href.startsWith('http') ? 'noopener' : undefined}
                  className={`${styles.contactCard} ${styles[`card-${opt.color}`]}`}
                >
                  <div className={`${styles.contactIcon} ${styles[`icon-${opt.color}`]}`}>
                    {opt.icon}
                  </div>
                  <div className={styles.contactInfo}>
                    <strong className={styles.contactTitle}>{opt.title}</strong>
                    <span className={styles.contactDesc}>{opt.desc}</span>
                    <span className={styles.contactLabel}>
                      {opt.label} <ArrowRight size={13} />
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <p className={styles.note}>
              ✓ Direct access to Jaggu — not a junior account manager.
              {' '}✓ Honest assessment of your project within 1 day.
              {' '}✓ No BS timelines or inflated quotes.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
