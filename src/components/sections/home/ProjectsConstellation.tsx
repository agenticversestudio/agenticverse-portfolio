'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './ProjectsConstellation.module.css';

type Accent = 'orange' | 'violet' | 'emerald' | 'ash';

interface Project {
  id:    string;
  name:  string;
  type:  string;
  desc:  string;
  tech:  string[];
  status: string;
  statusType: Accent;
  href:  string;
  size?: 'large' | 'medium' | 'small';
  accentColor: Accent;
  externalHref?: string;
}

const PROJECTS: Project[] = [
  {
    id: 'hotel-royal-palace',
    name: 'Hotel Royal Palace',
    type: 'Client Website',
    desc: 'Full production hotel website — booking engine, Razorpay payments, WhatsApp OTP, admin panel, SEO. Built for a real hotel in Bargarh, Odisha.',
    tech: ['Node.js', 'MySQL', 'Prisma', 'Docker', 'Razorpay'],
    status: '✅ LIVE',
    statusType: 'emerald',
    href: '/work/hotel-royal-palace',
    externalHref: 'https://thehotelroyalpalace.com',
    size: 'large',
    accentColor: 'emerald',
  },
  {
    id: 'agentic-call',
    name: 'Agentic Call',
    type: 'SaaS Product',
    desc: 'AI Voice Calling SaaS for Indian SMBs — clinics, hotels, real estate, coaching. Never miss a customer call again.',
    tech: ['Next.js', 'Prisma', 'PostgreSQL', 'Docker', 'Redis'],
    status: '🔄 Active',
    statusType: 'orange',
    href: '/work/agentic-call',
    size: 'medium',
    accentColor: 'violet',
  },
  {
    id: 'ai-product-architect',
    name: 'AI Product Architect',
    type: 'SaaS Product',
    desc: 'Turns a founder\'s raw idea into a 20-document engineering blueprint via 11 AI agents + adaptive wizard.',
    tech: ['Next.js', 'Supabase', 'OpenRouter', 'Razorpay'],
    status: '🔄 Active',
    statusType: 'orange',
    href: '/work/ai-product-architect',
    size: 'medium',
    accentColor: 'violet',
  },
  {
    id: 'ims-erp',
    name: 'IMS-ERP',
    type: 'Business Software',
    desc: 'Google Apps Script ERP — inventory, sales, GST billing, Razorpay. Zero hosting cost, lifetime license.',
    tech: ['Google Apps Script', 'Sheets', 'Node.js', 'OAuth'],
    status: '✅ Shipped',
    statusType: 'emerald',
    href: '/work/ims-erp',
    size: 'small',
    accentColor: 'emerald',
  },
  {
    id: 'learnrt',
    name: 'Learnrt',
    type: 'Marketplace SaaS',
    desc: 'India-first digital product marketplace — UPI-native, mobile-first. Notes, templates, tools, code. Gumroad for Bharat.',
    tech: ['Next.js', 'Supabase', 'Cashfree', 'TypeScript'],
    status: '🔄 Building',
    statusType: 'violet',
    href: '/work/learnrt',
    size: 'small',
    accentColor: 'orange',
  },
  {
    id: 'instaagent',
    name: 'InstaAgent',
    type: 'AI SaaS',
    desc: 'Personalized AI UGC Reel generator for Indian affiliate creators. Product link → AI video → WhatsApp share.',
    tech: ['Next.js', 'n8n', 'Supabase', 'AI Agents'],
    status: '🔄 Building',
    statusType: 'violet',
    href: '/work/instaagent',
    size: 'small',
    accentColor: 'violet',
  },
  {
    id: 'lifeos',
    name: 'LifeOS',
    type: 'Mobile App',
    desc: 'AI-powered personal life companion. Routines, journaling, habits, voice conversations — all in one Flutter app.',
    tech: ['Flutter', 'Firebase', 'AI', 'Voice'],
    status: '📋 Specced',
    statusType: 'ash',
    href: '/work/lifeos',
    size: 'small',
    accentColor: 'violet',
  },
  {
    id: 'graficverse',
    name: 'GraficVerse',
    type: 'Agency',
    desc: 'Social media marketing agency co-founded with Shriyan Shakti. Real clients, real campaigns, live website.',
    tech: ['Next.js', 'Tailwind', 'Social Media', 'AI'],
    status: '✅ Active',
    statusType: 'emerald',
    href: '/work/graficverse',
    size: 'small',
    accentColor: 'orange',
  },
  {
    id: 'content-factory',
    name: 'Content Factory',
    type: 'AI Pipeline',
    desc: 'Automated content pipeline — topic in, Instagram/LinkedIn/Reel out. Powered by n8n + Claude.',
    tech: ['n8n', 'Claude API', 'Webhook'],
    status: '🔄 Active',
    statusType: 'orange',
    href: '/work/content-factory',
    size: 'small',
    accentColor: 'orange',
  },
];

const STATUS_COLOR: Record<string, Accent> = {
  emerald: 'emerald',
  orange:  'orange',
  violet:  'violet',
  ash:     'ash',
};

export default function ProjectsConstellation() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className={styles.section} id="projects" ref={ref}>
      <div className="container">
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow eyebrow-violet">The Arsenal</span>
          <h2 className={styles.title}>
            12 systems. <span className="accent-violet">One</span> mind.
          </h2>
          <p className={styles.sub}>
            Every project below is a real system — built, shipped, or actively under construction.
            No fake portfolios, no template websites.
          </p>
        </motion.div>

        <div className={styles.bentoGrid}>
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${styles.card} ${styles[`card-${project.size || 'small'}`]} ${styles[`accent-${project.accentColor}`]}`}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.05 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Card content */}
              <div className={styles.cardInner}>
                <div className={styles.cardTop}>
                  <div className={styles.cardMeta}>
                    <span className={`badge badge-${project.statusType}`}>
                      {project.status}
                    </span>
                    <span className={styles.cardType}>{project.type}</span>
                  </div>
                  {(project.externalHref || project.href) && (
                    <Link
                      href={project.externalHref || project.href}
                      {...(project.externalHref ? { target: '_blank', rel: 'noopener' } : {})}
                      className={styles.cardLink}
                      aria-label={`Open ${project.name}`}
                    >
                      <ArrowUpRight size={16} />
                    </Link>
                  )}
                </div>

                <h3 className={styles.cardName}>{project.name}</h3>
                <p className={styles.cardDesc}>{project.desc}</p>

                <div className={styles.cardTech}>
                  {project.tech.slice(0, 4).map((t) => (
                    <span key={t} className={styles.techChip}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Hover glow overlay */}
              <div className={styles.cardGlow} aria-hidden />
            </motion.div>
          ))}
        </div>

        <motion.div
          className={styles.footer}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Link href="/work" className="btn-secondary">
            View All Projects →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
