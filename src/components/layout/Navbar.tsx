'use client';

import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <nav className={`${styles.nav} container`}>
        <Link href="/" className={styles.logo}>
          <span className="gradient-text">Agentic Verse</span>
        </Link>
        <ul className={styles.links}>
          <li><Link href="#services">Services</Link></li>
          <li><Link href="#work">Work</Link></li>
          <li><Link href="#about">About</Link></li>
          <li><Link href="#contact" className={styles.cta}>Get Started</Link></li>
        </ul>
      </nav>
    </header>
  );
}
