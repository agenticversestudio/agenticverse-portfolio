import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './tools.module.css';

export const metadata: Metadata = {
  title: 'Free AI Tools — AgenticVerse',
  description:
    'Free AI-powered tools for marketers, creators, and businesses. Content writer, name generator, GEO audit, and more from AgenticVerse.',
};

const tools = [
  {
    icon: '✍️',
    title: 'AI Content Writer',
    desc: 'Generate Instagram captions, LinkedIn posts, Reel scripts, and email subject lines in seconds. Powered by Claude.',
    category: 'Content',
    status: 'active',
    link: '#tool-content-writer',
  },
  {
    icon: '🎨',
    title: 'Business Name Generator',
    desc: 'Find domain-available, niche-targeted business names using AI. Get 20 name ideas in under 10 seconds.',
    category: 'Business',
    status: 'active',
    link: '#tool-name-generator',
  },
  {
    icon: '📊',
    title: 'GEO Audit Tool',
    desc: 'Check if your brand appears in AI search engines like ChatGPT, Gemini, and Perplexity. Free weekly audit.',
    category: 'SEO / GEO',
    status: 'coming-soon',
    link: '#',
  },
  {
    icon: '📧',
    title: 'Email Subject Generator',
    desc: 'Generate high-converting email subject lines for your campaigns. Input your product, get 10 subject lines.',
    category: 'Content',
    status: 'coming-soon',
    link: '#',
  },
  {
    icon: '💼',
    title: 'Proposal Builder (AI)',
    desc: 'Generate professional project proposals and quotes from a simple brief. Save hours on every sales pitch.',
    category: 'Business',
    status: 'coming-soon',
    link: '#',
  },
  {
    icon: '⚡',
    title: 'n8n Workflow Ideas',
    desc: 'Describe your business process and get 5 n8n workflow ideas with estimated time saved per week.',
    category: 'Automation',
    status: 'coming-soon',
    link: '#',
  },
];

export default function ToolsPage() {
  const active = tools.filter(t => t.status === 'active');
  const soon = tools.filter(t => t.status === 'coming-soon');

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Free AI Tools</span>
          <h1 className={styles.h1}>
            Try <span className="accent">AgenticVerse</span> before you hire us.
          </h1>
          <p className={styles.sub}>
            Useful AI utilities built by the same team that builds AI agents and automation for businesses.
            Free to use. No signup required.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className={styles.sectionTitle}>Available <span className="accent">Now</span></h2>
          <div className={styles.grid}>
            {active.map(tool => (
              <div key={tool.title} id={tool.link.replace('#', '')} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.icon}>{tool.icon}</span>
                  <span className={styles.tag}>{tool.category}</span>
                </div>
                <h3 className={styles.cardTitle}>{tool.title}</h3>
                <p className={styles.cardDesc}>{tool.desc}</p>
                <div className={styles.toolPreview}>
                  <div className={styles.toolPlaceholder}>
                    <span>🔧</span>
                    <span>Tool UI coming soon</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h2 className={styles.sectionTitle} style={{ marginTop: 'var(--space-20)' }}>
            Coming <span className="accent">Soon</span>
          </h2>
          <div className={styles.soonGrid}>
            {soon.map(tool => (
              <div key={tool.title} className={styles.soonCard}>
                <div className={styles.cardTop}>
                  <span className={styles.icon}>{tool.icon}</span>
                  <span className={styles.tag}>{tool.category}</span>
                </div>
                <h3 className={styles.cardTitle}>{tool.title}</h3>
                <p className={styles.cardDesc}>{tool.desc}</p>
                <span className={styles.soonBadge}>Coming Soon</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ctaBand}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Need custom AI tools for your business?</h2>
          <p className={styles.ctaSub}>We build bespoke AI agents, automation workflows, and internal tools tailored to your exact operations.</p>
          <div className={styles.ctaActions}>
            <Link href="/contact" className="btn-primary">Build Custom Tools &rarr;</Link>
            <Link href="/services" className="btn-secondary">View Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
