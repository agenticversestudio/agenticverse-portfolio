'use client';

import Link from 'next/link';
import { Zap, ArrowUpRight, Mail, ExternalLink, Share2, GitBranch } from 'lucide-react';
import styles from './Footer.module.css';

const WORK_LINKS = [
  { href: '/work/hotel-royal-palace', label: 'Hotel Royal Palace' },
  { href: '/work/ims-erp',            label: 'IMS-ERP' },
  { href: '/work/agentic-call',       label: 'Agentic Call' },
  { href: '/work/learnrt',            label: 'Learnrt' },
  { href: '/work',                    label: 'All Projects →' },
];

const SERVICE_LINKS = [
  { href: '/services#ai-agents',    label: 'AI Agents & Automation' },
  { href: '/services#software',     label: 'Custom Software' },
  { href: '/services#web',          label: 'Web & Mobile Apps' },
  { href: '/services#growth',       label: 'Growth Tech' },
];

const PRODUCT_LINKS = [
  { href: '/products/hotelos',         label: 'HotelOS' },
  { href: '/products/agentic-call',    label: 'Agentic Call' },
  { href: '/products/ai-architect',    label: 'AI Product Architect' },
  { href: '/products/content-factory', label: 'Content Factory' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top CTA band */}
      <div className={styles.topBand}>
        <div className="container">
          <div className={styles.ctaBand}>
            <div className={styles.ctaText}>
              <p className="eyebrow">Open to new projects</p>
              <h2 className={styles.ctaHeading}>
                Got an idea? Let&apos;s build your <span className="accent">empire</span>.
              </h2>
            </div>
            <a
              href="mailto:agenticversestudio@gmail.com"
              className={`btn-primary ${styles.ctaButton}`}
            >
              Start a Project <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className={styles.main}>
        <div className="container">
          <div className={styles.grid}>

            {/* Brand column */}
            <div className={styles.brandCol}>
              <Link href="/" className={styles.logo}>
                <img
                  src="/images/logo/logo-mark.png"
                  alt="AgenticVerse Logo"
                  style={{ width: '28px', height: '28px', objectFit: 'contain' }}
                />
                <span className={styles.logoName}>AgenticVerse</span>
              </Link>
              <p className={styles.tagline}>
                Building India&apos;s AI empire — one vibe-coded system at a time.
              </p>
              <p className={styles.founderNote}>
                Founded by{' '}
                <Link href="/about" className={styles.founderLink}>
                  Jaggu (Jagatmohan Padhan)
                </Link>
                {' '}· 10+ years building software since 2016.
              </p>

              {/* Social links */}
              <div className={styles.socials}>
                <a href="mailto:agenticversestudio@gmail.com" className={styles.social} aria-label="Email">
                  <Mail size={16} />
                </a>
                <a href="https://twitter.com/agenticverse" target="_blank" rel="noopener" className={styles.social} aria-label="Twitter/X">
                  <Share2 size={16} />
                </a>
                <a href="https://linkedin.com/in/jagatmohan-padhan" target="_blank" rel="noopener" className={styles.social} aria-label="LinkedIn">
                  <ExternalLink size={16} />
                </a>
                <a href="https://github.com/agenticversestudio" target="_blank" rel="noopener" className={styles.social} aria-label="GitHub">
                  <GitBranch size={16} />
                </a>
              </div>
            </div>

            {/* Work links */}
            <div className={styles.linkCol}>
              <p className={styles.colLabel}>Work</p>
              <ul className={styles.linkList}>
                {WORK_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={styles.footerLink}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services links */}
            <div className={styles.linkCol}>
              <p className={styles.colLabel}>Services</p>
              <ul className={styles.linkList}>
                {SERVICE_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={styles.footerLink}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products links */}
            <div className={styles.linkCol}>
              <p className={styles.colLabel}>Products</p>
              <ul className={styles.linkList}>
                {PRODUCT_LINKS.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={styles.footerLink}>{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className={styles.bottom}>
            <p className={styles.copyright}>
              © 2026 AgenticVerse · All rights reserved
            </p>
            <p className={styles.builtBy}>
              Vibe-coded by{' '}
              <span className={styles.jaggu}>Jaggu</span>
              {' '}with AI ⚡
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
