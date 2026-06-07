import styles from './Button.module.css';

type ButtonProps = {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  onClick?: () => void;
  className?: string;
};

export default function Button({ children, variant = 'primary', href, onClick, className = '' }: ButtonProps) {
  const cls = `${styles.btn} ${styles[variant]} ${className}`;

  if (href) {
    return <a href={href} className={cls}>{children}</a>;
  }

  return (
    <button className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
