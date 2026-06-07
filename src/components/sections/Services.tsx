'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Zap,
  Code2,
  Package,
  Share2,
  TrendingUp,
  FileText,
  Palette,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import styles from './Services.module.css';

type WingId = 'ANTIGRAVITY' | 'GRAFICVERSE';

interface Service {
  Icon: LucideIcon;
  title: string;
  desc: string;
}

interface Wing {
  label: string;
  tagline: string;
  services: Service[];
}

const WINGS: Record<WingId, Wing> = {
  ANTIGRAVITY: {
    label: 'ANTIGRAVITY',
    tagline: 'Technology wing — AI, automation, and full-stack engineering',
    services: [
      {
        Icon: Bot,
        title: 'AI Agents',
        desc: 'Custom agents that handle sales, support, and ops 24/7 — fully autonomous, fully yours.',
      },
      {
        Icon: Zap,
        title: 'n8n Automation',
        desc: 'Connect your tools, eliminate manual work. Save 40+ hours every month without hiring.',
      },
      {
        Icon: Code2,
        title: 'Full-Stack SaaS',
        desc: 'End-to-end web applications — Next.js, TypeScript, modern backend, production-deployed.',
      },
      {
        Icon: Package,
        title: 'Micro-SaaS Products',
        desc: 'Plug-and-play SaaS products like HotelOS — launch faster, earn recurring revenue.',
      },
    ],
  },
  GRAFICVERSE: {
    label: 'GRAFICVERSE',
    tagline: 'Creative wing — brand, content, and growth',
    services: [
      {
        Icon: Share2,
        title: 'Social Media AI',
        desc: 'AI-powered content generation and scheduling for consistent, on-brand presence.',
      },
      {
        Icon: TrendingUp,
        title: 'SEO & GEO',
        desc: 'Rank on Google and AI answer engines. Be discovered before your competitors.',
      },
      {
        Icon: FileText,
        title: 'Content Strategy',
        desc: 'AI-assisted content pipelines — from brief to published, at scale, every week.',
      },
      {
        Icon: Palette,
        title: 'Brand Identity',
        desc: 'Visual identity, design systems, and brand guidelines that make you unforgettable.',
      },
    ],
  },
};

export default function Services() {
  const [active, setActive] = useState<WingId>('ANTIGRAVITY');
  const wing = WINGS[active];

  return (
    <section className={`${styles.services} section`} id="services">
      <div className="container">
        <p className={styles.eyebrow}>What We Build</p>
        <h2 className={styles.heading}>
          Two Wings.{' '}
          <span className="gradient-text">One Mission.</span>
        </h2>

        {/* Wing tabs */}
        <div className={styles.tabs}>
          {(Object.keys(WINGS) as WingId[]).map((key) => (
            <button
              key={key}
              className={`${styles.tab} ${active === key ? styles.tabActive : ''}`}
              onClick={() => setActive(key)}
              type="button"
            >
              <span className={styles.tabLabel}>{WINGS[key].label}</span>
              {active === key && (
                <motion.span
                  className={styles.tabUnderline}
                  layoutId="tab-underline"
                />
              )}
            </button>
          ))}
        </div>

        <p className={styles.tagline}>{wing.tagline}</p>

        {/* Services grid — animates on wing switch */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className={styles.grid}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
          >
            {wing.services.map((svc) => (
              <div key={svc.title} className={styles.card}>
                <svc.Icon
                  size={22}
                  strokeWidth={1.5}
                  className={styles.icon}
                  aria-hidden="true"
                />
                <h3 className={styles.cardTitle}>{svc.title}</h3>
                <p className={styles.cardDesc}>{svc.desc}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
