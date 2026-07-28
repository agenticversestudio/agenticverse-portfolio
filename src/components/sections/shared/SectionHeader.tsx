import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  eyebrow,
  title,
  accentWord,
  subtitle,
  align = 'center',
}: SectionHeaderProps) {
  const parts = accentWord ? title.split(accentWord) : [title];
  return (
    <div className={`${styles.header} ${align === 'left' ? styles.left : styles.center}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className={styles.title}>
        {accentWord ? (
          <>
            {parts[0]}
            <span className="accent">{accentWord}</span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  );
}
