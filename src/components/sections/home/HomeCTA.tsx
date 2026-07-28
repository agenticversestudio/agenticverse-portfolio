import Link from 'next/link';
import styles from './HomeCTA.module.css';

export default function HomeCTA() {
  return (
    <section className={`section ${styles.cta}`}>
      <div className="container">
        <div className={styles.inner}>
          <span className="eyebrow">Let&apos;s Build</span>
          <h2 className={styles.headline}>
            Have a business problem?
            <br />
            Let&apos;s build the <span className="accent">system</span>.
          </h2>
          <p className={styles.sub}>
            Tell us what you&apos;re trying to automate, build, or grow.
            We&apos;ll map out the right solution — no generic quotes, no sales pitch.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className="btn-primary">Start a Project &rarr;</Link>
            <Link href="/services" className="btn-secondary">Explore Services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
