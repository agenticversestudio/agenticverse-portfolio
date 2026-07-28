'use client';
import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '@/components/sections/shared/ProductCard';
import FilterTabs from '@/components/ui/FilterTabs';
import { products } from '@/lib/products';
import styles from './FeaturedProducts.module.css';

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'SaaS', value: 'saas' },
  { label: 'AI Agents', value: 'ai-agent' },
  { label: 'Automation', value: 'automation' },
  { label: 'Business Systems', value: 'business-system' },
];

export default function FeaturedProducts() {
  const [active, setActive] = useState('all');
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const filtered = active === 'all' ? products : products.filter(p => p.category === active);

  return (
    <section ref={ref} className="section">
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="eyebrow">Built by AgenticVerse</span>
          <h2 className={styles.title}>
            Software that works <span className="accent">for you</span>.
          </h2>
          <p className={styles.sub}>Ready-to-deploy AI tools, business systems, and automation products.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className={styles.filters}
        >
          <FilterTabs tabs={tabs} active={active} onChange={setActive} />
        </motion.div>

        <div className={styles.grid}>
          {filtered.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/marketplace" className="btn-secondary">View Marketplace &rarr;</Link>
        </div>
      </div>
    </section>
  );
}
