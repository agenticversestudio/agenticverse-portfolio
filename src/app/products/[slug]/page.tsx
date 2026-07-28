import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProduct, products, statusLabels, categoryLabels } from '@/lib/products';
import Badge from '@/components/ui/Badge';
import styles from './product.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: `${product.name} — AgenticVerse`,
    description: product.description,
  };
}

const statusVariant: Record<string, 'orange' | 'success' | 'warning' | 'muted' | 'default'> = {
  live: 'success', beta: 'orange', 'coming-soon': 'warning', internal: 'muted', planned: 'default',
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/marketplace">Marketplace</Link>
            <span>/</span>
            <span>{product.name}</span>
          </div>
          <div className={styles.heroMeta}>
            <span className={styles.category}>{categoryLabels[product.category]}</span>
            <Badge label={statusLabels[product.status]} variant={statusVariant[product.status]} />
          </div>
          <h1 className={styles.h1}>{product.name}</h1>
          <p className={styles.tagline}>{product.tagline}</p>
          <p className={styles.description}>{product.description}</p>
          {product.demoNote && (
            <div className={styles.demoNote}>
              <span className={styles.demoIcon}>ℹ️</span>
              <span>{product.demoNote}</span>
            </div>
          )}
          <div className={styles.heroActions}>
            <Link href="/contact" className="btn-primary">Get {product.name} &rarr;</Link>
            <Link href="/marketplace" className="btn-secondary">← Back to Marketplace</Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={`section ${styles.features}`}>
        <div className="container">
          <span className="eyebrow">What&apos;s Included</span>
          <h2 className={styles.sectionTitle}>Key <span className="accent">Features</span></h2>
          <div className={styles.featuresGrid}>
            {product.features.map(f => (
              <div key={f.title} className={styles.featureCard}>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className={`section ${styles.useCases}`}>
        <div className="container">
          <div className={styles.useCasesLayout}>
            <div>
              <span className="eyebrow">Perfect For</span>
              <h2 className={styles.sectionTitle}>Use <span className="accent">Cases</span></h2>
              <ul className={styles.useCaseList}>
                {product.useCases.map(u => (
                  <li key={u} className={styles.useCaseItem}>
                    <span className={styles.checkIcon}>✓</span>
                    {u}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="eyebrow">Tech Stack</span>
              <h2 className={styles.sectionTitle}>Built <span className="accent">With</span></h2>
              <div className={styles.techTags}>
                {product.tech.map(t => (
                  <span key={t} className={styles.techTag}>{t}</span>
                ))}
              </div>
              <div className={styles.integrations}>
                <span className="eyebrow" style={{ marginTop: 'var(--space-8)', display: 'block' }}>Integrations</span>
                <div className={styles.techTags} style={{ marginTop: 'var(--space-3)' }}>
                  {product.integrations.map(i => (
                    <span key={i} className={styles.techTag}>{i}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className={`section ${styles.pricing}`}>
        <div className="container">
          <span className="eyebrow">Pricing</span>
          <h2 className={styles.sectionTitle}>Simple, <span className="accent">transparent</span> pricing</h2>
          <div className={styles.pricingGrid}>
            {product.pricing.map(plan => (
              <div key={plan.name} className={`${styles.plan} ${plan.highlight ? styles.planHighlight : ''}`}>
                {plan.highlight && <div className={styles.planBadge}>Most Popular</div>}
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.planPrice}>
                  <span className={styles.price}>{plan.price}</span>
                  {plan.period && <span className={styles.period}>{plan.period}</span>}
                </div>
                <ul className={styles.planFeatures}>
                  {plan.features.map(f => (
                    <li key={f} className={styles.planFeature}>
                      <span className={styles.checkIcon}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={plan.highlight ? 'btn-primary' : 'btn-secondary'}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`section ${styles.faq}`}>
        <div className="container">
          <span className="eyebrow">FAQ</span>
          <h2 className={styles.sectionTitle}>Frequently Asked <span className="accent">Questions</span></h2>
          <div className={styles.faqList}>
            {product.faq.map(item => (
              <div key={item.q} className={styles.faqItem}>
                <h3 className={styles.faqQ}>{item.q}</h3>
                <p className={styles.faqA}>{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.finalCta}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Ready to deploy <span className="accent">{product.name}</span>?</h2>
          <p className={styles.ctaSub}>Contact us to get started. We handle setup, onboarding, and support.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn-primary">Contact Us &rarr;</Link>
            <Link href="/marketplace" className="btn-secondary">Back to Marketplace</Link>
          </div>
        </div>
      </section>
    </>
  );
}
