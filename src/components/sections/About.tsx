'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { TargetAndTransition } from 'framer-motion';
import styles from './About.module.css';

const FOUNDERS = [
  {
    name: 'Jagatmohan Padhan',
    role: 'Technical Lead',
    wing: 'AI & Automation',
    initials: 'JP',
    bio: 'Builds the technical core — AI agents, automation pipelines, and full-stack products. 10+ years in software, now focused on shipping autonomous systems for real businesses.',
    skills: ['AI Agents', 'n8n Automation', 'Next.js', 'Full-Stack SaaS'],
  },
  {
    name: 'Shriyan Shakti',
    role: 'Creative Lead',
    wing: 'Design & Marketing',
    initials: 'SS',
    bio: 'Leads Graficverse — brand identity, content strategy, and social systems. Turns AI-first capability into a voice and look that businesses remember.',
    skills: ['Brand Identity', 'Social Media AI', 'Content Strategy', 'SEO & GEO'],
  },
];

function PinIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  const show = (anim: TargetAndTransition, delay: number) => ({
    initial: reduce ? false : anim,
    animate: inView ? { opacity: 1, x: 0, y: 0 } : reduce ? undefined : anim,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className={`${styles.about} section`} id="about" ref={ref}>
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.intro}>
            <motion.p className="eyebrow" {...show({ opacity: 0, y: 16 }, 0)}>
              About
            </motion.p>
            <motion.h2 className={styles.heading} {...show({ opacity: 0, y: 16 }, 0.08)}>
              Two builders, one <span className="accent">vision</span>.
            </motion.h2>
            <motion.p className={styles.sub} {...show({ opacity: 0, y: 16 }, 0.15)}>
              AgenticVerse is an AI-first studio based in India. We build the systems
              that make businesses run faster — autonomous agents, smart automation,
              and software that works without you watching.
            </motion.p>
            <motion.p className={styles.location} {...show({ opacity: 0, y: 12 }, 0.25)}>
              <PinIcon />
              <span>India · since 2016</span>
            </motion.p>
          </div>

          <div className={styles.founders}>
            {FOUNDERS.map((f, i) => (
              <motion.article
                key={f.name}
                className={styles.card}
                {...show({ opacity: 0, x: 28 }, 0.12 + i * 0.12)}
              >
                <div className={styles.cardHead}>
                  <span className={styles.avatar}>{f.initials}</span>
                  <div>
                    <p className={styles.name}>{f.name}</p>
                    <p className={styles.roleLabel}>
                      {f.role} · {f.wing}
                    </p>
                  </div>
                </div>

                <p className={styles.bio}>{f.bio}</p>

                <div className={styles.skills}>
                  {f.skills.map((s) => (
                    <span key={s} className={styles.skill}>
                      {s}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
