import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Globe, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { getCaseStudy, caseStudies, categoryLabels } from '@/lib/portfolio';
import styles from './slug.module.css';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: `${cs.title} — Case Study | Jaggu / AgenticVerse`,
    description: cs.tagline,
  };
}

export default async function GenericWorkSlugPage({ params }: Props) {
  const { slug } = await params;

  // Hotel Royal Palace has its own dedicated rich page
  if (slug === 'hotel-royal-palace') {
    redirect('/work/hotel-royal-palace');
  }

  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Back link */}
        <Link href="/work" className={styles.backLink}>
          <ArrowLeft size={16} /> All Projects
        </Link>

        {/* Header */}
        <header className={styles.caseHeader}>
          <div className={styles.headerMeta}>
            <span className="badge badge-orange">
              {cs.categories.map((c) => categoryLabels[c]).join(' · ')}
            </span>
            <span className={styles.headerType}>{cs.industry}</span>
            <span className={styles.headerYear}>{cs.timeline}</span>
          </div>

          <h1 className={styles.caseTitle}>{cs.title}</h1>
          <p className={styles.caseSub}>{cs.client}</p>

          <p className={styles.caseIntro}>{cs.tagline}</p>

          {cs.liveUrl && (
            <div className={styles.headerActions}>
              <a
                href={cs.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Visit Live <ArrowUpRight size={16} />
              </a>
            </div>
          )}
        </header>

        {/* Metrics Grid */}
        {cs.results.length > 0 && (
          <div className={styles.metricsGrid}>
            {cs.results.map(({ metric, value }) => (
              <div key={metric} className={styles.metricCard}>
                <span className={styles.metricValue}>{value}</span>
                <span className={styles.metricLabel}>{metric}</span>
              </div>
            ))}
          </div>
        )}

        {/* Challenge & Solution */}
        <section className={styles.section}>
          <span className="eyebrow eyebrow-ash">Problem &amp; Approach</span>
          <h2 className={styles.sectionTitle}>The Challenge &amp; Solution</h2>
          <div className={styles.challengeGrid}>
            <div className={styles.challengeCard}>
              <span className={styles.cardHeaderTag} style={{ color: '#ef4444' }}>❌ The Problem</span>
              <p>{cs.problem}</p>
            </div>
            <div className={styles.challengeCard} style={{ borderColor: 'var(--c-orange-border)' }}>
              <span className={styles.cardHeaderTag} style={{ color: 'var(--c-orange)' }}>⚡ Jaggu&apos;s Solution</span>
              <p>{cs.solution}</p>
            </div>
          </div>
        </section>

        {/* What Was Built */}
        <section className={styles.section}>
          <span className="eyebrow eyebrow-emerald">Deliverables</span>
          <h2 className={styles.sectionTitle}>What Was Built</h2>
          <div className={styles.featuresGrid}>
            {cs.whatWeBuilt.map(({ title, description }) => (
              <div key={title} className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <CheckCircle2 size={18} />
                </div>
                <h4 className={styles.featureTitle}>{title}</h4>
                <p className={styles.featureDesc}>{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className={styles.section}>
          <span className="eyebrow eyebrow-violet">Technology</span>
          <h2 className={styles.sectionTitle}>Tech Stack</h2>
          <div className={styles.techChips}>
            {cs.tech.map((t) => (
              <span key={t} className={styles.techChip}>{t}</span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className={styles.endCta}>
          <h3 className={styles.endCtaTitle}>
            Want a system like {cs.title} built for your business?
          </h3>
          <p className={styles.endCtaDesc}>
            Jaggu builds custom AI agents, automation pipelines, and full-stack software from scratch.
          </p>
          <a href="mailto:agenticversestudio@gmail.com" className="btn-primary">
            Email Jaggu → agenticversestudio@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
