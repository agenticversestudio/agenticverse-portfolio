import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './about.module.css';

export const metadata: Metadata = {
  title: 'About — AgenticVerse',
  description:
    'AgenticVerse is an AI-first technology company building intelligent systems, automation, and software products. Founded by Jagatmohan Padhan.',
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">About AgenticVerse</span>
          <h1 className={styles.h1}>
            We believe AI should
            <br />
            <span className="accent">execute work</span>, not just
            <br />
            answer questions.
          </h1>
        </div>
      </section>

      {/* Mission */}
      <section className={`section ${styles.mission}`}>
        <div className="container">
          <div className={styles.missionLayout}>
            <div>
              <span className="eyebrow">Our Mission</span>
              <h2 className={styles.missionTitle}>Make intelligent automation accessible to every business.</h2>
            </div>
            <div>
              <p className={styles.missionBody}>
                Most businesses know AI can help them. But they don't know where to start, what to build, or how to deploy it without spending a fortune.
              </p>
              <p className={styles.missionBody}>
                AgenticVerse exists to close that gap. We build AI agents, automation systems, websites, and software products that solve real business problems permanently — not just temporarily.
              </p>
              <p className={styles.missionBody}>
                We work with businesses that want to stop managing processes manually and start scaling intelligently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What we believe */}
      <section className={`section ${styles.beliefs}`}>
        <div className="container">
          <span className="eyebrow">Our Philosophy</span>
          <h2 className={styles.secTitle}>What we <span className="accent">believe</span>.</h2>
          <div className={styles.beliefGrid}>
            {[
              { icon: '🤖', title: 'AI should do real work', desc: 'Not just generate text. AI should execute processes, make decisions, and handle operations end-to-end.' },
              { icon: '🎯', title: 'Outcomes over hours', desc: 'We sell business results — not billable hours. Every engagement is measured by what gets solved.' },
              { icon: '🛠️', title: 'Build once, run forever', desc: 'Every system we build is designed to operate autonomously without constant human intervention.' },
              { icon: '📉', title: 'No fake demos', desc: 'We only show real work. Every case study, every product, every tool is production-ready.' },
              { icon: '🇮🇳', title: 'Made for India, built for the world', desc: 'We understand Indian business needs. But our tools and capabilities compete globally.' },
              { icon: '🚀', title: 'Products > services', desc: 'Every service we offer is a step toward productizing it. Recurring revenue compounds.' },
            ].map(b => (
              <div key={b.title} className={styles.beliefCard}>
                <span className={styles.beliefIcon}>{b.icon}</span>
                <h3 className={styles.beliefTitle}>{b.title}</h3>
                <p className={styles.beliefDesc}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two wings */}
      <section className={`section ${styles.wings}`}>
        <div className="container">
          <span className="eyebrow">Structure</span>
          <h2 className={styles.secTitle}>Two wings, one <span className="accent">company</span>.</h2>
          <div className={styles.wingGrid}>
            <div className={styles.wingCard}>
              <h3 className={styles.wingName}>Antigravity</h3>
              <p className={styles.wingRole}>Technology Wing</p>
              <p className={styles.wingDesc}>Builds AI systems, automation workflows, web applications, and SaaS products. The engineering and product arm of AgenticVerse.</p>
              <div className={styles.wingTech}>
                {['AI Agents', 'n8n', 'Next.js', 'Supabase', 'Claude API'].map(t => <span key={t} className={styles.techTag}>{t}</span>)}
              </div>
            </div>
            <div className={styles.wingCard}>
              <h3 className={styles.wingName}>Graficverse</h3>
              <p className={styles.wingRole}>Marketing Wing</p>
              <p className={styles.wingDesc}>Handles SEO, GEO, social media marketing, GMB management, and brand strategy. The growth and marketing arm of AgenticVerse.</p>
              <div className={styles.wingTech}>
                {['SEO', 'GEO', 'Social Media', 'GMB', 'Brand Strategy'].map(t => <span key={t} className={styles.techTag}>{t}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className={`section ${styles.founder}`}>
        <div className="container">
          <div className={styles.founderLayout}>
            <div className={styles.founderCard}>
              <div className={styles.founderAvatar}>J</div>
              <h3 className={styles.founderName}>Jagatmohan Padhan</h3>
              <p className={styles.founderRole}>Founder, AgenticVerse</p>
              <p className={styles.founderBio}>
                Builder. Problem solver. AI-first by conviction, not trend.
                Built AgenticVerse to turn complex AI and automation capabilities into accessible, practical systems for businesses of every size.
              </p>
              <div className={styles.founderLinks}>
                <a href="https://linkedin.com/in/jagatmohan" target="_blank" rel="noopener noreferrer" className={styles.founderLink}>LinkedIn</a>
                <a href="https://instagram.com/agenticverse" target="_blank" rel="noopener noreferrer" className={styles.founderLink}>Instagram</a>
              </div>
            </div>
            <div className={styles.founderQuote}>
              <blockquote className={styles.quote}>
                &ldquo;I started AgenticVerse because I saw too many businesses either ignoring AI entirely or being overwhelmed by it. We exist to make the gap disappear.&rdquo;
              </blockquote>
              <div className={styles.capabilities}>
                <h3 className={styles.capTitle}>Core Capabilities</h3>
                <div className={styles.capList}>
                  {[
                    'AI agent architecture and development',
                    'n8n workflow design and automation',
                    'Full-stack web development (Next.js)',
                    'Google Apps Script systems',
                    'Business system design and deployment',
                  ].map(c => (
                    <div key={c} className={styles.capItem}>
                      <span className={styles.capDot}/>
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaBand}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Ready to build with us?</h2>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn-primary">Start a Project &rarr;</Link>
            <Link href="/portfolio" className="btn-secondary">See Our Work</Link>
          </div>
        </div>
      </section>
    </>
  );
}
