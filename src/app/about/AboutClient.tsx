'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, MapPin, Calendar, Zap } from 'lucide-react';
import styles from './about.module.css';

const TIMELINE = [
  { year: '2016', title: 'First Line of Code', desc: 'Started web development — HTML, CSS, JavaScript. Built first websites for local businesses in Bargarh, Odisha.' },
  { year: '2018', title: 'Full-Stack Dev', desc: 'Leveled up to PHP, MySQL, then Node.js. Started taking on complex client projects — eCommerce, portals, dashboards.' },
  { year: '2021', title: 'React & Modern Stack', desc: 'Switched to React → Next.js. Discovered the power of component architecture and modern JavaScript tooling.' },
  { year: '2023', title: 'AI Enters the Picture', desc: 'First exposure to LLM APIs (GPT-3.5, then Claude). Built first AI-powered tools. Realized AI is a productivity superpower.' },
  { year: '2024', title: 'Vibe Coder Mode', desc: 'Discovered n8n, agent frameworks, and prompt engineering at scale. Started building multi-agent systems. Shipped 3x faster.' },
  { year: '2025', title: 'First Client Delivery', desc: 'Built Hotel Royal Palace website — thehotelroyalpalace.com — complete production system from scratch. First real client. First real proof.' },
  { year: '2026', title: 'AgenticVerse Founded', desc: 'Officially launched AgenticVerse — AI agency + SaaS product studio. 12+ active projects. 10+ year journey paying off. Empire mode: ON.' },
];

const STRENGTHS = [
  { label: 'Full-Stack Web Dev',       score: 95, color: 'orange' },
  { label: 'AI Agent Architecture',    score: 88, color: 'violet' },
  { label: 'n8n Automation',           score: 92, color: 'violet' },
  { label: 'System Design',            score: 85, color: 'orange' },
  { label: 'SaaS Product Building',    score: 82, color: 'violet' },
  { label: 'UI/UX Design (Frontend)',  score: 78, color: 'orange' },
  { label: 'SEO & GEO Strategy',       score: 75, color: 'emerald' },
];

export default function AboutClient() {
  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const strengthsRef = useRef(null);

  const heroInView      = useInView(heroRef,      { once: true });
  const timelineInView  = useInView(timelineRef,  { once: true, margin: '-60px' });
  const strengthsInView = useInView(strengthsRef, { once: true, margin: '-60px' });

  return (
    <div className={styles.page}>
      <div className="container">

        {/* ── HERO ── */}
        <motion.section
          ref={heroRef}
          className={styles.heroSection}
          initial={{ opacity: 0, y: 24 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Avatar placeholder (shows initials until real photo added) */}
          <div className={styles.avatarWrap}>
            <div className={styles.avatar}>
              <span className={styles.avatarInitials}>J</span>
              <div className={styles.avatarRing} aria-hidden />
            </div>
            <div className={styles.avatarBadge}>
              <Zap size={12} />
              Founder
            </div>
          </div>

          <div className={styles.heroContent}>
            <div className={styles.topMeta}>
              <span className="badge badge-emerald">
                <span className={styles.liveDot} aria-hidden /> Open to Projects
              </span>
              <span className={styles.location}>
                <MapPin size={13} /> Bargarh, Odisha, India
              </span>
            </div>

            <h1 className={styles.heroName}>
              Jagatmohan Padhan
              <span className={styles.heroNick}> · Jaggu</span>
            </h1>

            <p className={styles.heroRole}>
              Founder, AgenticVerse · Full-Stack Dev + AI Agent Architect · Vibe Coder
            </p>

            <p className={styles.heroStory}>
              I&apos;ve been building software since 2016 — 10+ years of turning ideas
              into real, working systems. From early PHP websites for local businesses,
              to full-stack React/Node.js platforms, to AI-powered multi-agent systems today.
            </p>
            <p className={styles.heroStory}>
              I started AgenticVerse in 2026 because I realized I could build an entire
              AI-powered agency + SaaS product studio as a solo founder — using the same
              AI and automation tools I was selling to clients. That&apos;s the empire I&apos;m building.
            </p>

            <div className={styles.heroCta}>
              <Link href="/work" className="btn-primary">
                See My Work <ArrowRight size={16} />
              </Link>
              <a href="mailto:agenticversestudio@gmail.com" className="btn-secondary">
                Work With Jaggu
              </a>
            </div>
          </div>
        </motion.section>

        {/* ── TIMELINE ── */}
        <section className={styles.timelineSection} ref={timelineRef}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow eyebrow-ash">
              <Calendar size={13} /> The Journey
            </span>
            <h2 className={styles.sectionTitle}>
              10 years. <span className="accent">One direction.</span>
            </h2>
          </motion.div>

          <div className={styles.timeline}>
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                className={styles.timelineItem}
                initial={{ opacity: 0, x: -20 }}
                animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.timelineYear}>{item.year}</div>
                <div className={styles.timelineDot} aria-hidden />
                <div className={styles.timelineContent}>
                  <h4 className={styles.timelineTitle}>{item.title}</h4>
                  <p className={styles.timelineDesc}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── STRENGTHS ── */}
        <section className={styles.strengthsSection} ref={strengthsRef}>
          <motion.div
            className={styles.sectionHeader}
            initial={{ opacity: 0, y: 20 }}
            animate={strengthsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow eyebrow-violet">Skills</span>
            <h2 className={styles.sectionTitle}>
              What I&apos;m <span className="accent-violet">actually</span> good at.
            </h2>
          </motion.div>

          <div className={styles.strengthsList}>
            {STRENGTHS.map(({ label, score, color }, i) => (
              <motion.div
                key={label}
                className={styles.strengthItem}
                initial={{ opacity: 0, x: -16 }}
                animate={strengthsInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <div className={styles.strengthTop}>
                  <span className={styles.strengthLabel}>{label}</span>
                  <span className={`${styles.strengthScore} ${styles[`score-${color}`]}`}>
                    {score}%
                  </span>
                </div>
                <div className={styles.strengthBarBg}>
                  <motion.div
                    className={`${styles.strengthBar} ${styles[`bar-${color}`]}`}
                    initial={{ width: 0 }}
                    animate={strengthsInView ? { width: `${score}%` } : { width: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 + i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
