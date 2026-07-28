import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import { categoryLabels, statusLabels, type Product } from '@/lib/products';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

const statusVariant: Record<string, 'orange' | 'success' | 'warning' | 'muted' | 'default'> = {
  live: 'success',
  beta: 'orange',
  'coming-soon': 'warning',
  internal: 'muted',
  planned: 'default',
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className={styles.card}>
      <div className={styles.top}>
        <div className={styles.meta}>
          <span className={styles.category}>{categoryLabels[product.category]}</span>
          <Badge label={statusLabels[product.status]} variant={statusVariant[product.status]} />
        </div>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.tagline}>{product.tagline}</p>
      </div>
      <div className={styles.features}>
        {product.features.slice(0, 3).map(f => (
          <div key={f.title} className={styles.feature}>
            <span className={styles.dot} />
            <span>{f.title}</span>
          </div>
        ))}
      </div>
      <div className={styles.cta}>
        <span>View Product</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </Link>
  );
}
