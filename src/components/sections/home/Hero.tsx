'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useTheme } from '@/components/theme/ThemeProvider';
import { Send, CheckCircle2, MessageSquare, Database, ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const { theme } = useTheme();

  return (
    <section className={styles.hero}>
      {/* Subtle backdrop grid */}
      <div className={styles.gridOverlay} aria-hidden />

      <div className={`container ${styles.inner}`}>
        {/* Left Content Side */}
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow" style={{ letterSpacing: '0.14em' }}>
            AI &bull; AUTOMATION &bull; SOFTWARE
          </span>

          <h1 className={styles.headline}>
            We build <span className="accent">AI systems</span>
            <br />
            that take work
            <br />
            off your team.
          </h1>

          <p className={styles.sub}>
            Websites, automation, AI workers and business software designed around how your business actually works.
          </p>

          <div className={styles.actions}>
            <Link href="/contact" className="btn-primary">
              Start a Project <ArrowRight size={16} style={{ marginLeft: '6px' }} />
            </Link>
            <a href="#solutions" className="btn-secondary">
              See What We Build ↓
            </a>
          </div>

          <div className={styles.benefits}>
            <div className={styles.benefitItem}>
              <CheckCircle2 size={16} className={styles.benefitIcon} />
              <span>Save time</span>
            </div>
            <div className={styles.benefitItem}>
              <CheckCircle2 size={16} className={styles.benefitIcon} />
              <span>Get more leads</span>
            </div>
            <div className={styles.benefitItem}>
              <CheckCircle2 size={16} className={styles.benefitIcon} />
              <span>Automate operations</span>
            </div>
          </div>
        </motion.div>

        {/* Right System Flow Visual (Instead of abstract blobs) */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.flowCard}>
            <div className={styles.flowCardHeader}>
              <div className={styles.dots}>
                <span /><span /><span />
              </div>
              <span className={styles.flowCardTitle}>SYSTEM WORKFLOW</span>
              <span className={styles.pulseNode}>● Live</span>
            </div>

            <div className={styles.flowStages}>
              {/* Step 1 */}
              <div className={styles.stage}>
                <div className={styles.stageIcon}>
                  <MessageSquare size={16} />
                </div>
                <div className={styles.stageContent}>
                  <div className={styles.stageLabel}>Customer Inquiry</div>
                  <div className={styles.stageText}>"Can you qualify my project?"</div>
                </div>
              </div>

              <div className={styles.flowConnector} />

              {/* Step 2 */}
              <div className={styles.stage}>
                <div className={styles.stageIcon} style={{ borderColor: 'var(--c-orange)' }}>
                  <span className={styles.orangeCore} />
                </div>
                <div className={styles.stageContent}>
                  <div className={styles.stageLabel} style={{ color: 'var(--c-orange)' }}>AI Assistant</div>
                  <div className={styles.stageText}>Analyzing budget and requirements...</div>
                </div>
              </div>

              <div className={styles.flowConnector} />

              {/* Step 3 */}
              <div className={styles.stage}>
                <div className={styles.stageIcon}>
                  <CheckCircle2 size={16} style={{ color: '#4ade80' }} />
                </div>
                <div className={styles.stageContent}>
                  <div className={styles.stageLabel}>Lead Qualified</div>
                  <div className={styles.stageText} style={{ color: '#4ade80' }}>Budget matched ($10K+)</div>
                </div>
              </div>

              <div className={styles.flowConnector} />

              {/* Step 4 */}
              <div className={styles.stage}>
                <div className={styles.stageIcon}>
                  <Database size={16} />
                </div>
                <div className={styles.stageContent}>
                  <div className={styles.stageLabel}>CRM Updated</div>
                  <div className={styles.stageText}>Lead logged &amp; follow-up sent</div>
                </div>
              </div>

              <div className={styles.flowConnector} />

              {/* Step 5 */}
              <div className={styles.stage} style={{ border: '1px dashed var(--c-hairline)' }}>
                <div className={styles.stageIcon}>
                  <Send size={16} />
                </div>
                <div className={styles.stageContent}>
                  <div className={styles.stageLabel}>Team Notified</div>
                  <div className={styles.stageText}>Inquiry forwarded to dashboard</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
