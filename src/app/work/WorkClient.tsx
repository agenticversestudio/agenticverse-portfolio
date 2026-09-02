'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Globe } from 'lucide-react';
import styles from './work.module.css';

type Filter = 'All' | 'Live' | 'SaaS' | 'Automation' | 'Agency';

interface Project {
  id:          string;
  name:        string;
  type:        string;
  category:    Filter[];
  desc:        string;
  longDesc:    string;
  tech:        string[];
  status:      string;
  statusType:  'emerald' | 'orange' | 'violet' | 'ash';
  href:        string;
  externalHref?: string;
  accentColor: 'orange' | 'violet' | 'emerald';
  year:        string;
}

const PROJECTS: Project[] = [
  {
    id: 'hotel-royal-palace',
    name: 'Hotel Royal Palace',
    type: 'Client Website + Booking Engine',
    category: ['Live', 'Agency'],
    desc: 'Full production hotel website with booking, payments, and admin — for a real hotel already on MakeMyTrip, Goibibo, JustDial.',
    longDesc: 'Complete digital operating system: booking engine with real-time availability, Razorpay payment gateway, WhatsApp OTP + confirmation, PDF booking voucher, SEO-optimized, and a full admin panel the hotel owner runs daily.',
    tech: ['Node.js', 'Express', 'MySQL', 'Prisma', 'Docker', 'Razorpay', 'WhatsApp API', 'Nginx'],
    status: '✅ LIVE',
    statusType: 'emerald',
    href: '/work/hotel-royal-palace',
    externalHref: 'https://thehotelroyalpalace.com',
    accentColor: 'emerald',
    year: '2025–2026',
  },
  {
    id: 'ai-agents',
    name: 'Custom AI Voice & Lead Qualification Agents',
    type: 'AI Solution & Service',
    category: ['SaaS', 'Automation'],
    desc: '24/7 intelligent voice receptionists and WhatsApp lead qualification bots tailored for Indian SMBs.',
    longDesc: 'Custom AI agent deployment that answers phone calls, qualifies customer intent in natural Indian accents, logs requirements, and schedules appointments directly into calendars.',
    tech: ['AI Voice API', 'Next.js', 'PostgreSQL', 'Docker', 'WhatsApp API'],
    status: '⚡ Active Capability',
    statusType: 'orange',
    href: '/services#ai-agents',
    accentColor: 'violet',
    year: '2025–2026',
  },
  {
    id: 'ims-erp',
    name: 'IMS-ERP Business System',
    type: 'Ready-to-Sell Software',
    category: ['Live', 'Automation'],
    desc: 'Google Sheets & Apps Script ERP — inventory management, purchase orders, sales billing, GST, Razorpay integration.',
    longDesc: 'Zero monthly hosting cost ERP built on Google Sheets + Apps Script. Complete inventory lifecycle, multi-user access via OAuth, real-time sync, Razorpay payment integration, and GST-compliant invoicing.',
    tech: ['Google Apps Script', 'Google Sheets', 'Node.js', 'OAuth 2.0', 'Razorpay'],
    status: '✅ Ready to Sale',
    statusType: 'emerald',
    href: '/work/ims-erp',
    accentColor: 'emerald',
    year: '2025',
  },
  {
    id: 'fullstack-web',
    name: 'Full-Stack Web & SaaS Engineering',
    type: 'Development Service',
    category: ['SaaS', 'Live'],
    desc: 'High-performance Next.js 16 platforms, custom REST APIs, Supabase/PostgreSQL databases, and payment integrations.',
    longDesc: 'End-to-end full-stack web application development: ultra-fast SSR/SSG frontends, scalable Node.js backend services, secure authentication, payment gateway hooks, and containerized Docker deployments.',
    tech: ['Next.js 16', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Docker'],
    status: '⚡ Active Service',
    statusType: 'orange',
    href: '/services#web-development',
    accentColor: 'orange',
    year: '2024–2026',
  },
  {
    id: 'workflow-automation',
    name: 'n8n & Enterprise Automation Pipelines',
    type: 'Operational Service',
    category: ['Automation'],
    desc: 'Eliminate manual spreadsheet work. We build automated webhook pipelines connecting CRM, billing, and messaging channels.',
    longDesc: 'Automated data sync, customer notifications, PDF generation, and report delivery using self-hosted n8n workflows and webhook architectures.',
    tech: ['n8n', 'Webhooks', 'Claude API', 'REST APIs', 'Node.js'],
    status: '⚡ Active Service',
    statusType: 'violet',
    href: '/services#automation',
    accentColor: 'violet',
    year: '2025–2026',
  },
  {
    id: 'graficverse',
    name: 'GraficVerse Media Agency',
    type: 'Agency & Digital Growth',
    category: ['Agency'],
    desc: 'Regional marketing agency studio co-founded with Shriyan Shakti in Bargarh, Odisha.',
    longDesc: 'Full digital agency services: brand strategy, modern website design, video media creation, and social media campaign execution for regional businesses.',
    tech: ['Next.js', 'Tailwind', 'Digital Media', 'Brand Strategy'],
    status: '✅ Active Studio',
    statusType: 'emerald',
    href: '/work/graficverse',
    accentColor: 'orange',
    year: '2024–2026',
  },
];

const FILTERS: Filter[] = ['All', 'Live', 'SaaS', 'Automation', 'Agency'];

export default function WorkClient() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const heroRef = useRef(null);
  const gridRef = useRef(null);

  const heroInView = useInView(heroRef, { once: true });
  const gridInView = useInView(gridRef, { once: true, margin: '-60px' });

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeFilter === 'All') return true;
    return p.category.includes(activeFilter);
  });

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Hero header */}
        <motion.div
          ref={heroRef}
          className={styles.pageHeader}
          initial={{ opacity: 0, y: 24 }}
          animate={heroInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Work &amp; Capabilities</span>
          <h1 className={styles.pageTitle}>
            Live deliveries &amp; <span className="accent">proven craft</span>.
          </h1>
          <p className={styles.pageSub}>
            From production client platforms like Hotel Royal Palace to ready-to-sell business ERPs and custom full-stack AI engineering.
          </p>

          {/* Filter pills */}
          <div className={styles.filterBar}>
            {FILTERS.map((filter) => (
              <button
                key={filter}
                className={`${styles.filterBtn} ${activeFilter === filter ? styles.activeFilter : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                {filter === 'All' && <span className={styles.filterCount}>{PROJECTS.length}</span>}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects list */}
        <motion.div
          ref={gridRef}
          className={styles.projectsGrid}
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${styles.projectCard} ${styles[`accent-${project.accentColor}`]}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.07 * i }}
            >
              <div className={styles.cardMain}>
                <div className={styles.metaRow}>
                  <span className={`${styles.statusBadge} ${styles[`status-${project.statusType}`]}`}>
                    {project.status}
                  </span>
                  <span className={styles.projectType}>{project.type}</span>
                  <span className={styles.projectYear}>{project.year}</span>
                </div>

                <h2 className={styles.projectName}>
                  <Link href={project.href}>{project.name}</Link>
                </h2>

                <p className={styles.projectDesc}>{project.longDesc}</p>

                <div className={styles.techList}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.techPill}>{t}</span>
                  ))}
                </div>
              </div>

              <div className={styles.cardSidebar}>
                <div className={styles.sidebarActions}>
                  {project.externalHref && (
                    <a
                      href={project.externalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ fontSize: '0.8125rem', padding: '8px 14px' }}
                    >
                      Visit Site <Globe size={14} />
                    </a>
                  )}
                  <Link href={project.href} className="btn-primary" style={{ fontSize: '0.8125rem', padding: '8px 16px' }}>
                    View Case Study <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
