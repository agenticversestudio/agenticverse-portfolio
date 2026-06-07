'use client';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className="container">
        <div className={styles.grid}>

          {/* LEFT — text */}
          <div className={styles.content}>
            <motion.span
              className={styles.eyebrow}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              AI-First Tech Services · India
            </motion.span>

            <motion.h1
              className={styles.heading}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              We Build AI Agents
              <span className={`gradient-text ${styles.headingAccent}`}>
                That Never Sleep
              </span>
            </motion.h1>

            <motion.p
              className={styles.sub}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              From intelligent automation to full-stack SaaS — we engineer
              digital systems that work around the clock, so your business
              never stops growing.
            </motion.p>

            <motion.div
              className={styles.actions}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a href="#contact" className={styles.btnPrimary}>
                Start a Project
              </a>
              <a href="#work" className={styles.btnSecondary}>
                View Our Work
              </a>
            </motion.div>

            <motion.div
              className={styles.trust}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span>10+ Years</span>
              <span className={styles.sep} />
              <span>India &amp; International</span>
              <span className={styles.sep} />
              <span>20+ Projects</span>
            </motion.div>
          </div>

          {/* RIGHT — agent status card */}
          <motion.div
            className={styles.visual}
            initial={{ opacity: 0, x: 32 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.agentCard}>
              <div className={styles.cardTop}>
                <div className={styles.liveStatus}>
                  <span className={styles.pulseDot} />
                  <span>Agent Running</span>
                </div>
                <span className={styles.liveBadge}>LIVE</span>
              </div>

              <p className={styles.agentName}>Sambalpuriverse AI Agent</p>

              <div className={styles.cardMetrics}>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>12,453</span>
                  <span className={styles.metricLabel}>Queries Today</span>
                </div>
                <div className={styles.metric}>
                  <span className={styles.metricValue}>0.8s</span>
                  <span className={styles.metricLabel}>Avg. Response</span>
                </div>
              </div>

              <div className={styles.automationRow}>
                <div className={styles.barLabelRow}>
                  <span>Automation Rate</span>
                  <span className={styles.barPct}>90%</span>
                </div>
                <div className={styles.barTrack}>
                  <div className={styles.barFill} />
                </div>
              </div>
            </div>

            <div className={styles.chipRow}>
              <div className={styles.chip}>
                <span className={styles.chipValue}>40h</span>
                <span className={styles.chipLabel}>Saved / Month</span>
              </div>
              <div className={styles.chip}>
                <span className={styles.chipValue}>100%</span>
                <span className={styles.chipLabel}>Client Retention</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
