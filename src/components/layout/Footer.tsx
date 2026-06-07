import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <p className={styles.brand}>
          <span className="gradient-text">Agentic Verse</span>
        </p>
        <p className={styles.tagline}>AI Solutions That Never Sleep</p>
        <p className={styles.copy}>
          © {new Date().getFullYear()} Agentic Verse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
