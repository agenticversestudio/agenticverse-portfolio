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
    id: 'agentic-call',
    name: 'Agentic Call',
    type: 'AI SaaS Product',
    category: ['SaaS', 'Automation'],
    desc: 'AI Voice Calling SaaS for Indian SMBs — clinics, hotels, real estate. Marketing website Phase 1 done.',
    longDesc: 'Never miss a customer call again. Agentic Call is an AI-powered voice agent platform for Indian businesses with high inbound volume. Built a complete marketing website and landing page for Phase 1.',
    tech: ['Next.js 15', 'Prisma', 'PostgreSQL', 'Docker', 'Redis', 'shadcn/ui'],
    status: '🔄 Active',
    statusType: 'orange',
    href: '/work/agentic-call',
    accentColor: 'violet',
    year: '2026',
  },
  {
    id: 'ai-product-architect',
    name: 'AI Product Architect',
    type: 'AI SaaS Product',
    category: ['SaaS', 'Automation'],
    desc: '20-document AI PRD generator — turns raw product ideas into complete engineering blueprints via 11 specialized AI agents.',
    longDesc: 'Full product: adaptive wizard → 11 AI agent pipeline → real PDF/DOCX exports → Razorpay billing → Supabase auth. Generates PRDs, tech specs, API designs, UX flows, and more.',
    tech: ['Next.js', 'Supabase', 'OpenRouter', 'AI Agents', 'Razorpay', 'TypeScript'],
    status: '🔄 Active',
    statusType: 'orange',
    href: '/work/ai-product-architect',
    accentColor: 'violet',
    year: '2026',
  },
  {
    id: 'ims-erp',
    name: 'IMS-ERP',
    type: 'Business Software',
    category: ['Live'],
    desc: 'Google Apps Script ERP — inventory management, purchase orders, sales billing, GST, Razorpay integration.',
    longDesc: 'Zero hosting cost ERP built on Google Sheets + Apps Script. Complete inventory lifecycle, multi-user access via OAuth, real-time sync, Razorpay payment integration, and GST-compliant invoicing. Sold as ₹9,999 lifetime license.',
    tech: ['Google Apps Script', 'Google Sheets', 'Node.js', 'OAuth 2.0', 'Razorpay'],
    status: '✅ Shipped',
    statusType: 'emerald',
    href: '/work/ims-erp',
    accentColor: 'emerald',
    year: '2025',
  },
  {
    id: 'learnrt',
    name: 'Learnrt',
    type: 'Marketplace SaaS',
    category: ['SaaS'],
    desc: 'India-first digital product marketplace — UPI-native, mobile-first. Gumroad for Bharat. Notes, templates, tools, code.',
    longDesc: 'A complete marketplace platform: creator accounts, product uploads, UPI/Cashfree checkout, buyer dashboard, and SEO-optimized storefronts. Designed for Indian creators who need a domestic-first alternative to Gumroad.',
    tech: ['Next.js', 'Supabase', 'Cashfree', 'TypeScript', 'PostgreSQL'],
    status: '🔄 Building',
    statusType: 'violet',
    href: '/work/learnrt',
    accentColor: 'orange',
    year: '2026',
  },
  {
    id: 'instaagent',
    name: 'InstaAgent',
    type: 'AI SaaS Product',
    category: ['SaaS', 'Automation'],
    desc: 'AI UGC Reel generator for Indian affiliate creators. Product link → AI script → avatar video → WhatsApp share.',
    longDesc: 'Full-stack AI pipeline: creator enters affiliate product link → AI writes script → generates avatar video with lip-sync → adds Hinglish captions → posts to WhatsApp/Instagram. Built for Indian affiliate marketing scale.',
    tech: ['Next.js', 'n8n', 'Supabase', 'AI Agents', 'Video API'],
    status: '🔄 Building',
    statusType: 'violet',
    href: '/work/instaagent',
    accentColor: 'violet',
    year: '2026',
  },
  {
    id: 'lifeos',
    name: 'LifeOS',
    type: 'Mobile App',
    category: ['SaaS'],
    desc: 'AI personal life companion — routines, journaling, habit tracking, and voice conversations. Built for Flutter.',
    longDesc: 'An all-in-one personal companion app: AI voice conversations, habit and routine tracking, journaling, and behavioral insights. Designed for the Indian mobile-first user who wants an AI life coach without the subscription fatigue.',
    tech: ['Flutter', 'Firebase', 'Dart', 'AI Voice', 'Supabase'],
    status: '📋 Specced',
    statusType: 'ash',
    href: '/work/lifeos',
    accentColor: 'violet',
    year: '2026',
  },
  {
    id: 'graficverse',
    name: 'GraficVerse',
    type: 'Agency & Website',
    category: ['Live', 'Agency'],
    desc: 'Social media marketing agency co-founded with Shriyan Shakti. Real clients, live website, real campaigns.',
    longDesc: 'GraficVerse is a Bargarh-based social media marketing agency co-founded by Jaggu and designer Shriyan Shakti. Jaggu built and deployed the agency website from scratch.',
    tech: ['Next.js', 'Tailwind', 'TypeScript', 'Vercel'],
    status: '✅ Active',
    statusType: 'emerald',
    href: '/work/graficverse',
    externalHref: 'https://graficverse.com',
    accentColor: 'orange',
    year: '2025',
  },
  {
    id: 'content-factory',
    name: 'Content Factory',
    type: 'AI Automation Pipeline',
    category: ['Automation'],
    desc: 'n8n + Claude AI pipeline — topic in, Instagram/LinkedIn/Reel content out. Powers AgenticVerse content.',
    longDesc: 'An internal AI content engine that automates the entire content lifecycle. Input a topic or brief → n8n workflow triggers Claude → generates caption, hashtags, carousel script, and Reel script → delivers ready-to-post content.',
    tech: ['n8n', 'Claude API', 'Webhooks', 'Airtable'],
    status: '🔄 Active',
    statusType: 'orange',
    href: '/work/content-factory',
    accentColor: 'orange',
    year: '2026',
  },
];

const FILTERS: Filter[] = ['All', 'Live', 'SaaS', 'Automation', 'Agency'];

export default function WorkClient() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All');
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const filtered = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category.includes(activeFilter));

  return (
    <div className={styles.page}>
      <div className="container">

        {/* Header */}
        <motion.div
          ref={headerRef}
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">The Arsenal</span>
          <h1 className={styles.title}>Every system I&apos;ve built.</h1>
          <p className={styles.subtitle}>
            No templates. No WordPress installs. Every project here is custom software
            — real code, real clients, real problems solved.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`${styles.filterBtn} ${activeFilter === f ? styles.active : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
              {f !== 'All' && (
                <span className={styles.filterCount}>
                  {PROJECTS.filter((p) => p.category.includes(f)).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className={styles.projectsGrid}>
          {filtered.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${styles.projectCard} ${styles[`accent-${project.accentColor}`]}`}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              layout
            >
              <div className={styles.cardTop}>
                <div className={styles.cardMeta}>
                  <span className={`badge badge-${project.statusType}`}>{project.status}</span>
                  <span className={styles.cardYear}>{project.year}</span>
                </div>
                <div className={styles.cardLinks}>
                  {project.externalHref && (
                    <a
                      href={project.externalHref}
                      target="_blank"
                      rel="noopener"
                      className={styles.iconBtn}
                      aria-label="Open live site"
                    >
                      <Globe size={14} />
                    </a>
                  )}
                  <Link href={project.href} className={styles.iconBtn} aria-label="View case study">
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>

              <div className={styles.cardType}>{project.type}</div>
              <h2 className={styles.cardName}>{project.name}</h2>
              <p className={styles.cardDesc}>{project.longDesc}</p>

              <div className={styles.cardTech}>
                {project.tech.slice(0, 5).map((t) => (
                  <span key={t} className={styles.techChip}>{t}</span>
                ))}
              </div>

              <Link href={project.href} className={styles.caseStudyLink}>
                Read Case Study →
              </Link>

              <div className={styles.cardGlow} aria-hidden />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
