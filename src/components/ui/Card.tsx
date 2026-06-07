import styles from './Card.module.css';

type CardProps = {
  icon?: string;
  title: string;
  description: string;
  className?: string;
};

export default function Card({ icon, title, description, className = '' }: CardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      {icon && (
        <div className={styles.iconWrap}>
          <span className={styles.icon}>{icon}</span>
        </div>
      )}
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.desc}>{description}</p>
    </div>
  );
}
