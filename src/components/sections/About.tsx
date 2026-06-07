'use client';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin } from 'lucide-react';
import styles from './About.module.css';

const FOUNDERS = [
  {
    name: 'Jagatmohan',
    role: 'Technical Lead',
    wing: 'AI & Automation',
    initials: 'JM',
    avatarClass: styles.avatarIndigo,
    bio: '10+ years building full-stack applications, AI agents, and automation pipelines. Led Sambalpuriverse AI Agent, HotelOS, and multiple content generation systems from idea to production.',
    skills: ['AI Agents', 'n8n Automation', 'Next.js', 'Python', 'Full-Stack SaaS'],
  },
  {
    name: 'Shriyan Shakti',
    role: 'Creative Lead',
    wing: 'Design & Marketing',
    initials: 'SS',
    avatarClass: styles.avatarCyan,
    bio: 'Strategist and creative director behind Graficverse. Specializes in brand identity, social media strategy, and AI-powered content pipelines for modern businesses.',
    skills: ['Brand Identity', 'Social Media AI', 'Content Strategy', 'SEO/GEO', 'Campaign Design'],
  },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className={`${styles.about} section`} id="about" ref={ref}>
      <div className="container">
        <div className={styles.inner}>
          {/* Left — sticky intro */}
          <div className={styles.intro}>
            <motion.p
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              Who We Are
            </motion.p>
            <motion.h2
              className={styles.heading}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Two builders.{' '}
              <span className="gradient-text">One vision.</span>
            </motion.h2>
            <motion.p
              className={styles.sub}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              Agentic Verse is an AI-first technology studio based in India. We build the systems that make businesses run faster — autonomous agents, smart automation, and software that works without you watching.
            </motion.p>

            <motion.div
              className={styles.location}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <MapPin size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>India</span>
            </motion.div>
          </div>

          {/* Right — founders */}
          <div className={styles.founders}>
            {FOUNDERS.map((f, i) => (
              <motion.div
                key={f.name}
                className={styles.card}
                initial={{ opacity: 0, x: 28 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.12 + i * 0.12 }}
              >
                <div className={styles.cardHead}>
                  <span className={`${styles.avatar} ${f.avatarClass}`}>
                    {f.initials}
                  </span>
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
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
