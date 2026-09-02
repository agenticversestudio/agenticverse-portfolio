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
    type: 'Live Client Delivery',
    desc: 'Full production hotel website — direct booking engine, Razorpay payments, WhatsApp OTP, admin panel, SEO. Built for a real 3-star hotel in Bargarh, Odisha.',
    tech: ['Node.js', 'MySQL', 'Prisma', 'Docker', 'Razorpay'],
    status: '✅ LIVE',
    statusType: 'emerald',
    href: '/work/hotel-royal-palace',
    externalHref: 'https://thehotelroyalpalace.com',
    size: 'large',
    accentColor: 'emerald',
  },
  {
    id: 'ai-agents',
    name: 'Custom AI Voice & Lead Agents',
    type: 'AI Solution & Service',
    desc: '24/7 intelligent voice receptionists and WhatsApp lead qualification bots tailored for Indian SMBs — clinics, hotels, real estate, and coaching.',
    tech: ['AI Voice API', 'Next.js', 'PostgreSQL', 'WhatsApp API'],
    status: '⚡ Active Capability',
    statusType: 'orange',
    href: '/services#ai-agents',
    size: 'medium',
    accentColor: 'violet',
  },
  {
    id: 'ims-erp',
    name: 'IMS-ERP Business System',
    type: 'Ready-to-Sell Software',
    desc: 'Google Sheets & Apps Script ERP — stock inventory, sales, purchases, and GST billing. Zero monthly hosting cost, lifetime license model.',
    tech: ['Google Apps Script', 'Sheets', 'Node.js', 'OAuth'],
    status: '✅ Ready to Sale',
    statusType: 'emerald',
    href: '/work/ims-erp',
    size: 'medium',
    accentColor: 'emerald',
  },
  {
    id: 'fullstack-saas',
    name: 'Full-Stack Web & SaaS Engineering',
    type: 'Development Service',
    desc: 'High-performance Next.js 16 platforms, custom REST APIs, Supabase/PostgreSQL databases, and secure payment integrations built for scale.',
    tech: ['Next.js 16', 'TypeScript', 'Node.js', 'PostgreSQL'],
    status: '⚡ Active Service',
    statusType: 'orange',
    href: '/services#web-development',
    size: 'small',
    accentColor: 'orange',
  },
  {
    id: 'workflow-automation',
    name: 'n8n & Workflow Automation',
    type: 'Operational Service',
    desc: 'Eliminate manual spreadsheet work. We build automated webhook pipelines connecting CRM, billing, email, and notification channels.',
    tech: ['n8n', 'Webhooks', 'Claude API', 'REST APIs'],
    status: '⚡ Active Service',
    statusType: 'violet',
    href: '/services#automation',
    size: 'small',
    accentColor: 'violet',
  },
  {
    id: 'graficverse',
    name: 'GraficVerse Media Agency',
    type: 'Agency & Digital Growth',
    desc: 'Regional marketing agency studio co-founded with Shriyan Shakti in Bargarh. Brand strategy, digital campaigns, and social media growth.',
    tech: ['Next.js', 'Tailwind', 'Digital Media', 'Brand Strategy'],
    status: '✅ Active Studio',
    statusType: 'emerald',
    href: '/work/graficverse',
    size: 'small',
    accentColor: 'orange',
  },
];

export default function ProjectsConstellation() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className={styles.section} id="portfolio" ref={ref}>
      <div className="container">
        {/* Header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Solutions &amp; Proven Craft</span>
          <h2 className={styles.sectionTitle}>
            Live <span className="accent">deliveries</span> &amp; full-stack capabilities.
          </h2>
          <p className={styles.sectionSub}>
            From production client deployments like Hotel Royal Palace to ready-to-sell business ERPs and custom AI agent engineering.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className={styles.grid}>
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${styles.card} ${styles[`card-${project.size || 'small'}`]} ${styles[`accent-${project.accentColor}`]}`}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: 0.08 * i,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className={styles.cardHeader}>
                <span className={`${styles.badge} ${styles[`badge-${project.statusType}`]}`}>
                  {project.status}
                </span>
                <span className={styles.projectType}>{project.type}</span>
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.projectName}>{project.name}</h3>
                <p className={styles.projectDesc}>{project.desc}</p>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.techTags}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>

                <div className={styles.cardActions}>
                  {project.externalHref && (
                    <a
                      href={project.externalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.externalLink}
                      title="Visit Live Site"
                    >
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  <Link href={project.href} className={styles.detailLink}>
                    Explore <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <motion.div
          className={styles.bottomBar}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <span className={styles.bottomText}>
            Need a custom software platform or AI automation built for your business?
          </span>
          <Link href="/services" className="btn-primary">
            View All Services &rarr;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
