'use client';

import { motion } from 'framer-motion';
import { Headphones, Target, FileText, Calendar, Compass, BarChart } from 'lucide-react';
import styles from './AIAgents.module.css';

export default function AIAgents() {
  const workers = [
    {
      title: 'Customer Support',
      desc: 'Answers client inquiries, resolves ticket issues, and checks bookings 24/7.',
      icon: <Headphones size={20} />,
      color: '#3b82f6',
    },
    {
      title: 'Sales Assistant',
      desc: 'Finds leads, qualifies them by budget/scope, and schedules hot handoffs.',
      icon: <Target size={20} />,
      color: 'var(--c-orange)',
    },
    {
      title: 'Content Creator',
      desc: 'Generates ready-to-publish social captions, scripts, and drafts.',
      icon: <FileText size={20} />,
      color: '#a78bfa',
    },
    {
      title: 'Booking Coordinator',
      desc: 'Processes scheduling calendars, manages appointments, and handles notifications.',
      icon: <Calendar size={20} />,
      color: '#ec4899',
    },
    {
      title: 'Operations Specialist',
      desc: 'Links spreadsheets to invoice APIs, checks payment receipt, and logs entries.',
      icon: <Compass size={20} />,
      color: '#34d399',
    },
    {
      title: 'Analytics Assistant',
      desc: 'Audits rankings daily, extracts citation data, and compiles growth reports.',
      icon: <BarChart size={20} />,
      color: '#60a5fa',
    },
  ];

  return (
    <section className={styles.agentsSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">Digital Employees</span>
          <h2 className={styles.title}>Don&apos;t just use AI. Put it to work.</h2>
          <p className={styles.subtext}>
            AI workers designed to execute specific, repetitive tasks autonomously.
          </p>
        </div>

        {/* Compact grid layout */}
        <div className={styles.grid}>
          {workers.map((w, index) => (
            <motion.div
              key={w.title}
              className={styles.card}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.iconCircle} style={{ color: w.color }}>
                {w.icon}
              </div>
              <h3 className={styles.cardTitle}>{w.title}</h3>
              <p className={styles.cardDesc}>{w.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
