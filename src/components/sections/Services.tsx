'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import styles from './Services.module.css';

type IconName =
  | 'agents'
  | 'automation'
  | 'saas'
  | 'micro'
  | 'social'
  | 'seo'
  | 'content'
  | 'brand';

interface Service {
  icon: IconName;
  title: string;
  desc: string;
}

interface Wing {
  label: string;
  kind: string;
  tagline: string;
  services: Service[];
}

const WINGS: Wing[] = [
  {
    label: 'Antigravity',
    kind: 'Technology wing',
    tagline: 'AI, automation, and full-stack engineering.',
    services: [
      {
        icon: 'agents',
        title: 'AI Agents',
        desc: 'Autonomous agents that handle support, ops, and research — built on the latest LLMs.',
      },
      {
        icon: 'automation',
        title: 'n8n Automation',
        desc: 'Workflow automation that connects your tools and removes repetitive manual work.',
      },
      {
        icon: 'saas',
        title: 'Full-Stack SaaS',
        desc: 'End-to-end web products: Next.js front-ends, real databases, auth, and payments.',
      },
      {
        icon: 'micro',
        title: 'Micro-SaaS',
        desc: 'Focused single-purpose tools shipped fast — validate an idea without a big build.',
      },
    ],
  },
  {
    label: 'Graficverse',
    kind: 'Creative wing',
    tagline: 'Brand, content, and growth.',
    services: [
      {
        icon: 'social',
        title: 'Social Media AI',
        desc: 'AI-assisted content systems that keep your channels consistent and on-brand.',
      },
      {
        icon: 'seo',
        title: 'SEO & GEO',
        desc: 'Search and generative-engine optimization so people and AI both find you.',
      },
      {
        icon: 'content',
        title: 'Content Strategy',
        desc: 'Editorial planning and production that turns expertise into a steady content engine.',
      },
      {
        icon: 'brand',
        title: 'Brand Identity',
        desc: 'Logos, systems, and visual language that make a young brand look established.',
      },
    ],
  },
];

const ICON_PATHS: Record<IconName, React.ReactNode> = {
  agents: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <line x1="12" y1="4" x2="12" y2="8" />
      <circle cx="9" cy="14" r="1" />
      <circle cx="15" cy="14" r="1" />
    </>
  ),
  automation: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="12" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <line x1="8.2" y1="7.2" x2="15.8" y2="10.8" />
      <line x1="8.2" y1="16.8" x2="15.8" y2="13.2" />
    </>
  ),
  saas: (
    <>
      <path d="M12 3 21 8 12 13 3 8Z" />
      <path d="M3 13 12 18 21 13" />
    </>
  ),
  micro: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.5" />
      <rect x="13" y="4" width="7" height="7" rx="1.5" />
      <rect x="4" y="13" width="7" height="7" rx="1.5" />
      <rect x="13" y="13" width="7" height="7" rx="1.5" />
    </>
  ),
  social: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <line x1="8.2" y1="10.8" x2="15.8" y2="7.2" />
      <line x1="8.2" y1="13.2" x2="15.8" y2="16.8" />
    </>
  ),
  seo: (
    <>
      <circle cx="11" cy="11" r="6" />
      <line x1="15.5" y1="15.5" x2="21" y2="21" />
    </>
  ),
  content: (
    <>
      <path d="M6 3h8l4 4v14H6Z" />
      <path d="M14 3v4h4" />
      <line x1="9" y1="12" x2="15" y2="12" />
      <line x1="9" y1="16" x2="13" y2="16" />
    </>
  ),
  brand: <path d="M12 3 14.4 9.6 21 12 14.4 14.4 12 21 9.6 14.4 3 12 9.6 9.6Z" />,
};

function Icon({ name }: { name: IconName }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

function WingBlock({ wing }: { wing: Wing }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  return (
    <div className={styles.wing} ref={ref}>
      <div className={styles.wingHead}>
        <span className={styles.wingLabel}>{wing.label}</span>
        <span className={styles.wingKind}>{wing.kind}</span>
      </div>
      <p className={styles.wingTagline}>{wing.tagline}</p>

      <div className={styles.grid}>
        {wing.services.map((svc, i) => (
          <motion.article
            key={svc.title}
            className={styles.card}
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : reduce ? undefined : { opacity: 0, y: 28 }}
            transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.iconWrap}>
              <Icon name={svc.icon} />
            </span>
            <h3 className={styles.cardTitle}>{svc.title}</h3>
            <p className={styles.cardDesc}>{svc.desc}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className={`${styles.services} section`} id="services">
      <div className="container">
        <p className="eyebrow">Services</p>
        <h2 className={styles.heading}>
          Two wings, one <span className="accent">studio</span>.
        </h2>

        {WINGS.map((wing) => (
          <WingBlock key={wing.label} wing={wing} />
        ))}
      </div>
    </section>
  );
}
