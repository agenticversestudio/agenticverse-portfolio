'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import styles from './Hero.module.css';

/* Terminal lines that animate one by one */
const TERMINAL_LINES = [
  { text: '> cd /empire && ls -la projects/',        delay: 0,    color: 'mono' },
  { text: 'hotel-royal-palace/    [LIVE ✓]',          delay: 0.4,  color: 'emerald' },
  { text: 'ims-erp/               [SHIPPED ✓]',       delay: 0.8,  color: 'emerald' },
  { text: 'agentic-call/          [ACTIVE ✓]',        delay: 1.2,  color: 'orange' },
  { text: 'ai-product-architect/  [ACTIVE ✓]',        delay: 1.6,  color: 'orange' },
  { text: 'learnrt/               [BUILDING...]',     delay: 2.0,  color: 'violet' },
  { text: 'instaagent/            [BUILDING...]',     delay: 2.4,  color: 'violet' },
  { text: 'lifeos/                [SPEC DONE]',       delay: 2.8,  color: 'ash' },
  { text: '',                                          delay: 3.2,  color: 'mono' },
  { text: '> echo "Building India\'s AI Empire 🔥"',  delay: 3.4,  color: 'mono' },
  { text: 'Building India\'s AI Empire 🔥',           delay: 3.9,  color: 'orange' },
];

const STATS = [
  { value: '10+', label: 'Years Building' },
  { value: '12+', label: 'Systems Shipped' },
  { value: '1',   label: 'Live Client Site' },
  { value: '0',   label: 'VC Funding — Solo' },
];

export default function Hero() {
  const [visibleLines, setVisibleLines] = useState(0);
  const terminalRef = useRef<HTMLDivElement>(null);

  /* Reveal terminal lines one by one */
  useEffect(() => {
    const timers = TERMINAL_LINES.map((line, i) =>
      setTimeout(() => setVisibleLines(i + 1), line.delay * 1000 + 600)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  /* Auto-scroll terminal as lines appear */
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [visibleLines]);

  return (
    <section className={styles.hero} id="top">
      {/* Grid overlay decoration */}
      <div className={styles.gridOverlay} aria-hidden />

      <div className={`container ${styles.inner}`}>

        {/* ── LEFT: Content ── */}
        <div className={styles.content}>
          <motion.div
            className={styles.topBadge}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.liveDot} aria-hidden />
            <span>Available for new projects · Aug 2026</span>
          </motion.div>

          <motion.h1
            className={styles.headline}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Hi, I&apos;m{' '}
            <span className={styles.nameAccent}>Jaggu.</span>
          </motion.h1>

          <motion.p
            className={styles.subheadline}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Building India&apos;s <span className="accent">AI Empire</span> from Odisha —
            one vibe-coded system at a time.
          </motion.p>

          <motion.p
            className={styles.description}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            Full-stack developer + AI agent architect with 10+ years of craft.
            I build complete custom software — from hotel booking engines to AI voice agents —
            tailored to every business problem, using AI to ship 10x faster.
          </motion.p>

          {/* Eyebrow tags */}
          <motion.div
            className={styles.tags}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {['Vibe Coder', 'AI Architect', 'Empire Builder', 'AgenticVerse Founder'].map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            className={styles.actions}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/work" className="btn-primary">
              See My Work <ArrowRight size={16} />
            </Link>
            <a href="mailto:agenticversestudio@gmail.com" className="btn-secondary">
              Let&apos;s Build Together <ArrowUpRight size={15} />
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className={styles.statsRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
          >
            {STATS.map(({ value, label }, i) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statValue}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: Terminal Visual ── */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.terminal}>
            {/* Terminal header */}
            <div className={styles.terminalHeader}>
              <div className={styles.terminalDots}>
                <span className={styles.dotRed} />
                <span className={styles.dotYellow} />
                <span className={styles.dotGreen} />
              </div>
              <span className={styles.terminalTitle}>jaggu@agenticverse:~/empire</span>
              <span className={styles.liveIndicator}>
                <span className={styles.livePulse} aria-hidden />
                LIVE
              </span>
            </div>

            {/* Terminal body */}
            <div className={styles.terminalBody} ref={terminalRef}>
              {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                <div
                  key={i}
                  className={`${styles.terminalLine} ${styles[`line-${line.color}`]}`}
                  style={{ animation: `terminalLine 0.25s ease forwards` }}
                >
                  {line.text || '\u00A0'}
                </div>
              ))}

              {/* Blinking cursor */}
              {visibleLines < TERMINAL_LINES.length && (
                <div className={styles.cursor}>
                  <span className={styles.cursorText}>▋</span>
                </div>
              )}
              {visibleLines >= TERMINAL_LINES.length && (
                <div className={styles.terminalLine} style={{ marginTop: '8px' }}>
                  <span className={styles.promptSymbol}>❯</span>
                  <span className={styles.cursor2}>▋</span>
                </div>
              )}
            </div>

            {/* Terminal footer stats */}
            <div className={styles.terminalFooter}>
              <span className={styles.tfStat}>
                <span className={styles.tfDot} style={{ background: 'var(--c-emerald)' }} />
                2 Live
              </span>
              <span className={styles.tfStat}>
                <span className={styles.tfDot} style={{ background: 'var(--c-orange)' }} />
                4 Active
              </span>
              <span className={styles.tfStat}>
                <span className={styles.tfDot} style={{ background: 'var(--c-violet)' }} />
                4 Building
              </span>
            </div>
          </div>

          {/* Decorative glow rings */}
          <div className={styles.glowRing1} aria-hidden />
          <div className={styles.glowRing2} aria-hidden />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.a
        href="#identity"
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        aria-label="Scroll down"
      >
        <ChevronDown size={20} />
      </motion.a>
    </section>
  );
}
