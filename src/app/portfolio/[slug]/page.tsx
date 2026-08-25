import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { getCaseStudy, caseStudies, categoryLabels } from '@/lib/portfolio';
import styles from './casestudy.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return { title: `${cs.title} — Portfolio | AgenticVerse`, description: cs.tagline };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  if (slug === 'hotel-royal-palace') {
    redirect('/work/hotel-royal-palace');
  }
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.breadcrumb}>
            <Link href="/portfolio">Portfolio</Link>
            <span>/</span>
            <span>{cs.title}</span>
          </div>
          <div className={styles.heroMeta}>
            <span className={styles.industry}>{cs.industry}</span>
            <span className={styles.sep}>·</span>
            <span className={styles.timeline}>{cs.timeline}</span>
          </div>
          <h1 className={styles.h1}>{cs.title}</h1>
          <p className={styles.tagline}>{cs.tagline}</p>
          <div className={styles.cats}>
            {cs.categories.map(c => <span key={c} className={styles.cat}>{categoryLabels[c]}</span>)}
          </div>
        </div>
      </section>

      {/* Results bar */}
      <div className={styles.resultsBar}>
        <div className="container">
          <div className={styles.results}>
            {cs.results.map(r => (
              <div key={r.metric} className={styles.result}>
                <span className={styles.resultVal}>{r.value}</span>
                <span className={styles.resultMetric}>{r.metric}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Problem + Solution */}
      <section className="section">
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <span className="eyebrow">The Challenge</span>
              <h2 className={styles.secTitle}>Problem</h2>
              <p className={styles.bodyText}>{cs.problem}</p>
            </div>
            <div>
              <span className="eyebrow">The Approach</span>
              <h2 className={styles.secTitle}>Solution</h2>
              <p className={styles.bodyText}>{cs.solution}</p>
            </div>
          </div>
        </div>
      </section>

      {/* What we built */}
      <section className={`section ${styles.builtSection}`}>
        <div className="container">
          <span className="eyebrow">Deliverables</span>
          <h2 className={styles.secTitle}>What We <span className="accent">Built</span></h2>
          <div className={styles.builtGrid}>
            {cs.whatWeBuilt.map(item => (
              <div key={item.title} className={styles.builtCard}>
                <h3 className={styles.builtTitle}>{item.title}</h3>
                <p className={styles.builtDesc}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech + CTA */}
      <section className="section">
        <div className="container">
          <div className={styles.twoCol}>
            <div>
              <span className="eyebrow">Technology</span>
              <h2 className={styles.secTitle}>Tech Stack</h2>
              <div className={styles.techTags}>
                {cs.tech.map(t => <span key={t} className={styles.techTag}>{t}</span>)}
              </div>
            </div>
            <div className={styles.ctaBox}>
              <h3 className={styles.ctaBoxTitle}>Want something similar?</h3>
              <p className={styles.ctaBoxSub}>Tell us your requirements. We'll design the right system.</p>
              <Link href="/contact" className="btn-primary">Start a Project &rarr;</Link>
              {cs.liveUrl && (
                <a href={cs.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ marginTop: 'var(--space-3)' }}>
                  View Live Site &rarr;
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
