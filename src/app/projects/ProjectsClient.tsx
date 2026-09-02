'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import styles from './projects.module.css';

interface Prototype {
  id: string;
  name: string;
  status: string;
  desc: string;
  tech: string[];
  liveUrl: string;
  year: string;
}

const PROTOTYPES: Prototype[] = [
  {
    id: 'shriyan-shakti-portfolio',
    name: 'Shriyan Shakti — Portfolio',
    status: 'Live',
    desc: 'Personal portfolio for GraficVerse co-founder Shriyan Shakti — Creative Graphic Designer & AI Specialist. Built with Google Antigravity, deployed live on Vercel.',
    tech: ['Google Antigravity', 'Vercel'],
    liveUrl: 'https://shriyan-shakti-portfolio.vercel.app/',
    year: '2026',
  },
];

export default function ProjectsClient() {
  const heroRef = useRef(null);
  const gridRef = useRef(null);
  const heroInView = useInView(heroRef, { once: true });
  const gridInView = useInView(gridRef, { once: true, margin: '-60px' });

  return (
    <div className={styles.page}>
      <div className="container">
        <motion.div
          ref={heroRef}
          className={styles.pageHeader}
          initial={{ opacity: 0, y: 24 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Prototypes</span>
          <h1 className={styles.pageTitle}>
            Things I build for the <span className="accent">fun</span> of building them.
          </h1>
          <p className={styles.pageSub}>
            Fast, AI-assisted prototypes and experiments. Not every one becomes a client
            project, but every one is real and working, not a mockup.
          </p>
        </motion.div>

        <motion.div
          ref={gridRef}
          className={styles.grid}
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          {PROTOTYPES.map((p, i) => (
            <motion.a
              key={p.id}
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.07 * i }}
            >
              <div className={styles.cardTop}>
                <span className={styles.statusBadge}>{p.status}</span>
                <span className={styles.cardYear}>{p.year}</span>
              </div>
              <h2 className={styles.cardName}>
                {p.name} <ArrowUpRight size={16} className={styles.cardArrow} />
              </h2>
              <p className={styles.cardDesc}>{p.desc}</p>
              <div className={styles.techList}>
                {p.tech.map((t) => (
                  <span key={t} className={styles.techPill}>{t}</span>
                ))}
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
