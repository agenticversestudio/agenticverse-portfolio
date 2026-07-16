import type { Metadata } from 'next';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Products — AgenticVerse',
  description:
    'Self-serve tools and SaaS products from AgenticVerse — honest status, no vapor. See what\'s launching soon and what\'s on the roadmap.',
};

const ROADMAP = [
  {
    name: 'GEO Ranker Suite',
    desc: 'Tracks and audits brand citations on AI answer engines (ChatGPT, Perplexity, Gemini, Claude).',
    price: '₹5K – ₹15K/mo (planned)',
    stage: 'Researching',
  },
  {
    name: 'LeadBot',
    desc: 'WhatsApp AI lead capture and follow-up for any business type.',
    price: '₹2K – ₹5K/mo (planned)',
    stage: 'Deferred',
  },
  {
    name: 'HotelOS 2.0',
    desc: 'Booking, analytics, and management dashboard for small hotels, resorts, and homestays.',
    price: '₹3K – ₹8K/mo (planned)',
    stage: 'Planning',
  },
  {
    name: 'ClinicOS',
    desc: 'WhatsApp OPD booking and patient management for clinics.',
    price: '₹2K – ₹5K/mo (planned)',
    stage: 'Deferred',
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className={`${styles.hero} section`}>
        <div className="container">
          <p className="eyebrow">Products</p>
          <h1 className={styles.heading}>
            Built by us, used by <span className="accent">us first</span>.
          </h1>
          <p className={styles.intro}>
            We ship services first and turn what works into self-serve products. This
            page shows the real state of each one — nothing here is listed as
            &quot;available&quot; unless it actually is.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className={styles.sectionLabel}>Launching soon</p>

          <article className={styles.featureCard}>
            <div className={styles.featureHead}>
              <h2 className={styles.featureTitle}>IMS-ERP</h2>
              <span className={styles.badgeSoon}>Final security review in progress</span>
            </div>
            <p className={styles.featureDesc}>
              Inventory, sales, purchases, and GST billing — built on Google Sheets and
              Apps Script. One-time license, self-hosted on your own Google account, zero
              recurring hosting cost.
            </p>
            <div className={styles.featureMeta}>
              <span className={styles.price}>₹9,999 – ₹11,999</span>
              <span className={styles.priceNote}>one-time license</span>
            </div>
            <p className={styles.featureNote}>
              Not orderable yet — we&apos;re finishing a security audit before the first
              sale. Want to be first in line?
            </p>
            <a href="/#contact" className="btn-secondary">
              Join the waitlist
            </a>
          </article>

          <article className={styles.featureCard}>
            <div className={styles.featureHead}>
              <h2 className={styles.featureTitle}>Content Factory</h2>
              <span className={styles.badgeInternal}>Internal tool</span>
            </div>
            <p className={styles.featureDesc}>
              An AI content pipeline — topic in, Instagram/YouTube-ready scripts and
              captions out, with a quality gate before anything publishes. Right now it
              powers our own content. Once it has a real publishing track record, it
              becomes an external product.
            </p>
          </article>
        </div>
      </section>

      <section className={`${styles.roadmapSection} section`}>
        <div className="container">
          <p className={styles.sectionLabel}>Roadmap — not available yet</p>
          <div className={styles.grid}>
            {ROADMAP.map((p) => (
              <article key={p.name} className={styles.card}>
                <div className={styles.cardHead}>
                  <h3 className={styles.cardTitle}>{p.name}</h3>
                  <span className={styles.stagePill}>{p.stage}</span>
                </div>
                <p className={styles.cardDesc}>{p.desc}</p>
                <p className={styles.plannedPrice}>{p.price}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.ctaSection} section`}>
        <div className="container">
          <h2 className={styles.ctaHeading}>
            Want early access to <span className="accent">anything here</span>?
          </h2>
          <a href="/#contact" className="btn-primary">
            Get on the list
          </a>
        </div>
      </section>
    </>
  );
}
