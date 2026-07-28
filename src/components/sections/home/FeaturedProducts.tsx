'use client';

import Link from 'next/link';
import Badge from '@/components/ui/Badge';
import styles from './FeaturedProducts.module.css';

export default function FeaturedProducts() {
  return (
    <section className={styles.productsSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Out-Of-The-Box Systems</span>
          <h2 className={styles.title}>Software that works for you.</h2>
          <p className={styles.subtext}>
            Ready-to-use products built around solving real business operations.
          </p>
        </div>

        {/* Products layout grid */}
        <div className={styles.productsGrid}>
          {/* Featured Large Card: HotelOS */}
          <div className={styles.featuredProductCard}>
            <div className={styles.cardHeader}>
              <div className={styles.brandGroup}>
                <span className={styles.productIcon}>🏨</span>
                <div>
                  <h3 className={styles.productName}>HotelOS</h3>
                  <span className={styles.productTagline}>Hotel Operations Suite</span>
                </div>
              </div>
              <Badge label="Beta" variant="orange" />
            </div>

            <p className={styles.productDescription}>
              Run your hotel bookings, operations, room assignments, billing and GST invoices all from one simple system. No servers to host, no complicated database setups.
            </p>

            <div className={styles.visualPlaceholder}>
              <div className={styles.mockBrowser}>
                <div className={styles.browserHeader}>
                  <span className={styles.dot} /><span className={styles.dot} /><span className={styles.dot} />
                  <div className={styles.browserAddress}>hotelos.agenticverse.in</div>
                </div>
                <div className={styles.browserBody}>
                  <div className={styles.mockSidebar} />
                  <div className={styles.mockMain}>
                    <div className={styles.mockMetricRow}>
                      <div className={styles.mockMetricCard}>
                        <span>Rooms Booked</span>
                        <strong>18 / 24</strong>
                      </div>
                      <div className={styles.mockMetricCard}>
                        <span>Today's Rev</span>
                        <strong>₹32,450</strong>
                      </div>
                    </div>
                    <div className={styles.mockTable}>
                      <div className={styles.mockTableHeader} />
                      <div className={styles.mockTableRow} />
                      <div className={styles.mockTableRow} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.featuresList}>
              <span>✓ Booking Calendar</span>
              <span>✓ GST-Compliant Invoices</span>
              <span>✓ Role-Based Staff Access</span>
              <span>✓ Revenue Reports</span>
            </div>

            <Link href="/products/hotelos" className="btn-primary" style={{ width: 'fit-content' }}>
              See How It Works &rarr;
            </Link>
          </div>

          {/* Sidebar stack of two smaller cards */}
          <div className={styles.sidebarStack}>
            {/* Content Factory */}
            <div className={styles.productCard}>
              <div className={styles.productCardHeader}>
                <span className={styles.smallIcon}>✍️</span>
                <Badge label="Internal" variant="muted" />
              </div>
              <h3 className={styles.smallTitle}>Content Factory</h3>
              <p className={styles.smallDesc}>
                Create high-quality social media posts automatically. Feed a topic, receive captions, and script suggestions validated by AI.
              </p>
              <Link href="/products/content-factory" className={styles.exploreLink}>
                Explore &rarr;
              </Link>
            </div>

            {/* LeadBot */}
            <div className={styles.productCard} style={{ borderStyle: 'dashed' }}>
              <div className={styles.productCardHeader}>
                <span className={styles.smallIcon}>💬</span>
                <Badge label="Coming Soon" variant="warning" />
              </div>
              <h3 className={styles.smallTitle}>LeadBot</h3>
              <p className={styles.smallDesc}>
                Never miss a lead. An intelligent WhatsApp assistant that responds to customer questions, qualifies details, and logs hot leads 24/7.
              </p>
              <Link href="/products/leadbot" className={styles.exploreLink}>
                Join Waitlist &rarr;
              </Link>
            </div>
          </div>
        </div>

        <div className={styles.footerAction}>
          <Link href="/marketplace" className="btn-secondary">
            View All Products in Marketplace
          </Link>
        </div>
      </div>
    </section>
  );
}
