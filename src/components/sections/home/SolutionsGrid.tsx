'use client';

import Link from 'next/link';
import { ArrowRight, Globe, Zap, Cpu, Code } from 'lucide-react';
import styles from './SolutionsGrid.module.css';

interface SolutionsGridProps {
  activeGoal: string | null;
}

export default function SolutionsGrid({ activeGoal }: SolutionsGridProps) {
  // Check highlights
  const isHighlighted = (cardId: string) => {
    if (!activeGoal) return true; // everything is active when no goal is selected
    if (activeGoal === 'leads') return cardId === 'digital' || cardId === 'ai';
    if (activeGoal === 'time') return cardId === 'automation' || cardId === 'ai';
    if (activeGoal === 'ai') return cardId === 'ai';
    if (activeGoal === 'software') return cardId === 'software';
    if (activeGoal === 'grow') return cardId === 'digital';
    return false;
  };

  return (
    <section id="solutions" className={styles.solutionsSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Capabilities</span>
          <h2 className={styles.title}>From one automation to an entire business system.</h2>
          <p className={styles.subtext}>
            We can help at any stage — whether you need one workflow fixed or a complete digital system built from the ground up.
          </p>
        </div>

        {/* Asymmetric Layout */}
        <div className={styles.layoutGrid}>
          {/* Large Featured Card: Digital Presence */}
          <div 
            className={`${styles.featuredCard} ${!isHighlighted('digital') ? styles.dimmed : ''} ${isHighlighted('digital') && activeGoal ? styles.highlighted : ''}`}
          >
            <div className={styles.cardHeader}>
              <div className={styles.iconCircle}>
                <Globe size={24} />
              </div>
              <span className={styles.categoryTitle}>01</span>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>Digital Presence</h3>
              <p className={styles.cardDesc}>
                Your website should work as your best salesperson. We design and build conversion-focused sites optimized for search visibility and generation engines.
              </p>
              <div className={styles.tags}>
                <span>Websites</span>
                <span>SEO</span>
                <span>GEO</span>
                <span>Conversion Optimization</span>
              </div>
              <Link href="/services#web-development" className={styles.ctaLink}>
                Explore Solutions <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Side: Stack of 3 Supporting Cards */}
          <div className={styles.sidebarStack}>
            {/* Workflow Automation */}
            <div 
              className={`${styles.stackCard} ${!isHighlighted('automation') ? styles.dimmed : ''} ${isHighlighted('automation') && activeGoal ? styles.highlighted : ''}`}
            >
              <div className={styles.stackIcon}>
                <Zap size={20} />
              </div>
              <div className={styles.stackContent}>
                <h3 className={styles.stackTitle}>Workflow Automation</h3>
                <p className={styles.stackDesc}>
                  Stop doing repetitive work manually. Connect your CRM, payments, calendar, and email tools to flow data instantly.
                </p>
                <Link href="/services#automation" className={styles.stackCta}>
                  Learn more &rarr;
                </Link>
              </div>
            </div>

            {/* AI Workers */}
            <div 
              className={`${styles.stackCard} ${!isHighlighted('ai') ? styles.dimmed : ''} ${isHighlighted('ai') && activeGoal ? styles.highlighted : ''}`}
            >
              <div className={styles.stackIcon}>
                <Cpu size={20} />
              </div>
              <div className={styles.stackContent}>
                <h3 className={styles.stackTitle}>AI Workers</h3>
                <p className={styles.stackDesc}>
                  Put custom AI agents to work. We deploy intelligent assistants that reply to support tickets, qualify booking requests, and organize information 24/7.
                </p>
                <Link href="/services#ai-agents" className={styles.stackCta}>
                  Learn more &rarr;
                </Link>
              </div>
            </div>

            {/* Business Software */}
            <div 
              className={`${styles.stackCard} ${!isHighlighted('software') ? styles.dimmed : ''} ${isHighlighted('software') && activeGoal ? styles.highlighted : ''}`}
            >
              <div className={styles.stackIcon}>
                <Code size={20} />
              </div>
              <div className={styles.stackContent}>
                <h3 className={styles.stackTitle}>Business Software</h3>
                <p className={styles.stackDesc}>
                  Build the exact system your business needs. Custom portals, inventory boards, ERP sync modules, and Sheets-backed apps that are free to host.
                </p>
                <Link href="/services#web-development" className={styles.stackCta}>
                  Learn more &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
