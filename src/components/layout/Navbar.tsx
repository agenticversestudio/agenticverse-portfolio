'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, Zap } from 'lucide-react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { href: '/work',     label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/products', label: 'Products' },
  { href: '/about',    label: 'About' },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [progress,    setProgress]    = useState(0);
  const pathname = usePathname();
  const mobileRef = useRef<HTMLDivElement>(null);

  /* ── scroll effects ── */
  useEffect(() => {
    const onScroll = () => {
      const scrollY  = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      setScrolled(scrollY > 24);
      setProgress(maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── close mobile on route change ── */
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  /* ── lock body scroll when mobile open ── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  /* ── close on outside click ── */
  useEffect(() => {
    if (!mobileOpen) return;
    const handler = (e: MouseEvent) => {
      if (mobileRef.current && !mobileRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [mobileOpen]);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className={styles.progressBar}
        style={{ width: `${progress}%` }}
        aria-hidden
      />

      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`} ref={mobileRef}>
        <div className={`container ${styles.inner}`}>

          {/* Logo */}
          <Link href="/" className={styles.logo} aria-label="AgenticVerse home">
            <img
              src="/images/logo/logo-mark.png"
              alt="AgenticVerse Logo"
              className={styles.logoImage}
              style={{ width: '32px', height: '32px', objectFit: 'contain' }}
            />
            <div className={styles.logoText}>
              <span className={styles.logoName}>Jaggu</span>
              <span className={styles.logoDivider}>/</span>
              <span className={styles.logoAgency}>AgenticVerse</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className={styles.desktopNav} aria-label="Primary navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`${styles.navLink} ${pathname?.startsWith(href) ? styles.active : ''}`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className={styles.desktopActions}>
            <a
              href="mailto:agenticversestudio@gmail.com"
              className={styles.ctaBtn}
            >
              Let&apos;s Build <ArrowUpRight size={14} strokeWidth={2.5} />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className={styles.mobileToggle}
            onClick={() => setMobileOpen(v => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileOpen : ''}`}
          aria-hidden={!mobileOpen}
        >
          <nav className={styles.mobileNav} aria-label="Mobile navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`${styles.mobileNavLink} ${pathname?.startsWith(href) ? styles.active : ''}`}
              >
                {label}
              </Link>
            ))}
            <a
              href="mailto:agenticversestudio@gmail.com"
              className={styles.mobileCta}
            >
              Let&apos;s Build Together <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
