import Link from 'next/link';
import styles from './ConversionBand.module.css';

interface ConversionBandProps {
  eyebrow?: string;
  headline: string;
  subtext?: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta?: string;
  secondaryHref?: string;
}

export default function ConversionBand({
  eyebrow,
  headline,
  subtext,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref,
}: ConversionBandProps) {
  return (
    <section className={styles.band}>
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className={styles.headline}>{headline}</h2>
        {subtext && <p className={styles.subtext}>{subtext}</p>}
        <div className={styles.actions}>
          <Link href={primaryHref} className="btn-primary">{primaryCta}</Link>
          {secondaryCta && secondaryHref && (
            <Link href={secondaryHref} className="btn-secondary">{secondaryCta}</Link>
          )}
        </div>
      </div>
    </section>
  );
}
