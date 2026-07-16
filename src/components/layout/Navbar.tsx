'use client';

import { useEffect, useState } from 'react';
import styles from './Navbar.module.css';

const links = [
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="/#top" className={styles.brand} onClick={close}>
          AgenticVerse<span className={styles.dot}>.</span>
        </a>

        <nav className={styles.desktopLinks} aria-label="Primary">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
          <a href="/#contact" className={`btn-primary ${styles.cta}`}>
            Get started
          </a>
        </nav>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`${styles.burgerBar} ${open ? styles.barTop : ''}`} />
          <span className={`${styles.burgerBar} ${open ? styles.barMid : ''}`} />
          <span className={`${styles.burgerBar} ${open ? styles.barBot : ''}`} />
        </button>
      </div>

      {open && (
        <nav className={styles.mobilePanel} aria-label="Mobile">
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.mobileLink} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="/#contact" className={`btn-primary ${styles.mobileCta}`} onClick={close}>
            Get started
          </a>
        </nav>
      )}
    </header>
  );
}
