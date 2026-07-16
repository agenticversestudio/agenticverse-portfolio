import styles from './Footer.module.css';

const links = [
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.top}>
          <a href="/#top" className={styles.brand}>
            AgenticVerse<span className={styles.dot}>.</span>
          </a>
          <nav className={styles.links} aria-label="Footer">
            {links.map((l) => (
              <a key={l.href} href={l.href} className={styles.link}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} AgenticVerse · AI-first tech studio
          </p>
          <a className={styles.email} href="mailto:agenticversestudio@gmail.com">
            agenticversestudio@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
