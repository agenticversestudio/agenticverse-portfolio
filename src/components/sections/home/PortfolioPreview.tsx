'use client';

import Link from 'next/link';
import { ArrowRight, Image } from 'lucide-react';
import styles from './PortfolioPreview.module.css';

export default function PortfolioPreview() {
  return (
    <section className={styles.portfolioSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Proof</span>
          <h2 className={styles.title}>We don&apos;t just talk about systems. We build them.</h2>
          <p className={styles.subtext}>
            Real case studies from production systems we have designed, built, and deployed.
          </p>
        </div>

        {/* Portfolio Showcase Layout */}
        <div className={styles.showcaseGrid}>
          {/* Giant Featured Case Study: HotelOS */}
          <div className={styles.featuredCaseStudy}>
            <div className={styles.featuredContent}>
              <span className={styles.featuredLabel}>Featured Case Study</span>
              <h3 className={styles.featuredTitle}>HotelOS</h3>
              <p className={styles.featuredSubtitle}>
                A complete digital operating system for small hotels, resorts, and homestays.
              </p>
              
              <div className={styles.visualFrame}>
                <div className={styles.browserHeader}>
                  <span className={styles.dot} /><span className={styles.dot} /><span className={styles.dot} />
                  <div className={styles.browserTitle}>hotelos-dashboard.png</div>
                </div>
                <div className={styles.visualContent}>
                  <div className={styles.mockUIGrid}>
                    <div className={styles.mockPanelSide} />
                    <div className={styles.mockPanelMain}>
                      <div className={styles.mockTitleBar}>
                        <span className={styles.mockAvatar}>Manager</span>
                        <div className={styles.mockStatus}>Active Role</div>
                      </div>
                      <div className={styles.mockStatsRow}>
                        <div className={styles.statBox}>Bookings: <strong>142</strong></div>
                        <div className={styles.statBox}>Occupancy: <strong>88%</strong></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.moduleTags}>
                <span>Booking Desk</span>
                <span>Room Manager</span>
                <span>GST Billing Invoices</span>
                <span>Daily P&amp;L Reports</span>
              </div>

              <Link href="/portfolio/hotelos" className={styles.featuredCta}>
                Read Case Study <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Two smaller case study panels */}
          <div className={styles.smallCaseStudies}>
            {/* IMS-ERP */}
            <div className={styles.smallCard}>
              <span className={styles.smallCategory}>Operations</span>
              <h3 className={styles.smallCardTitle}>IMS-ERP</h3>
              <p className={styles.smallCardDesc}>
                Inventory, purchase orders, sales bills and real-time sync backed by Google Sheets and Apps Script.
              </p>
              <div className={styles.capabilityTags}>
                <span>Inventory Control</span>
                <span>Sales &amp; Billing</span>
                <span>Razorpay Sync</span>
              </div>
              <Link href="/portfolio/ims-erp" className={styles.smallCta}>
                View Case Study &rarr;
              </Link>
            </div>

            {/* Custom Web Presence */}
            <div className={styles.smallCard}>
              <span className={styles.smallCategory}>Marketing &amp; Design</span>
              <h3 className={styles.smallCardTitle}>AgenticVerse.in</h3>
              <p className={styles.smallCardDesc}>
                High-performance, SEO/GEO-optimized company platform built with Next.js and custom CSS Modules.
              </p>
              <div className={styles.capabilityTags}>
                <span>Design System v2.0</span>
                <span>Next.js 15 App</span>
                <span>Framer Transitions</span>
              </div>
              <Link href="/portfolio/agenticverse-website" className={styles.smallCta}>
                View Case Study &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.sectionFooter}>
          <Link href="/portfolio" className="btn-secondary">
            Browse All Case Studies
          </Link>
        </div>
      </div>
    </section>
  );
}
