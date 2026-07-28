'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Brain, RefreshCw, Bell, ArrowRight } from 'lucide-react';
import styles from './InteractiveFlow.module.css';

export default function InteractiveFlow() {
  const steps = [
    {
      title: 'Customer Inquiry',
      subtitle: 'Starts the trigger',
      icon: <MessageCircle size={20} />,
      desc: '"I want to book a room for this weekend."',
      color: '#3b82f6',
    },
    {
      title: 'AI Worker',
      subtitle: 'Understands & replies',
      icon: <Brain size={20} />,
      desc: '"Sure! We have Deluxe rooms available. Book now?"',
      color: 'var(--c-orange)',
    },
    {
      title: 'Workflow Automation',
      subtitle: 'Handles operations',
      icon: <RefreshCw size={20} />,
      desc: 'Creates invoice, reserves room, updates calendar.',
      color: '#a78bfa',
    },
    {
      title: 'Your Business Team',
      subtitle: 'Takes action',
      icon: <Bell size={20} />,
      desc: 'Received booking receipt and room details instantly.',
      color: '#4ade80',
    },
  ];

  return (
    <section className={styles.flowSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">How It Operates</span>
          <h2 className={styles.title}>See the system in action.</h2>
          <p className={styles.subtext}>
            Here is how AgenticVerse links conversational entrypoints directly to back-office execution systems.
          </p>
        </div>

        <div className={styles.flowContainer}>
          {steps.map((step, index) => (
            <div key={step.title} className={styles.stepWrapper}>
              <motion.div
                className={styles.stepCard}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className={styles.stepIconWrapper} style={{ '--accent': step.color } as React.CSSProperties}>
                  {step.icon}
                </div>
                <div className={styles.stepContent}>
                  <div className={styles.metaRow}>
                    <span className={styles.stepNum}>0{index + 1}</span>
                    <span className={styles.stepSubtitle}>{step.subtitle}</span>
                  </div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <div className={styles.stepBubble}>
                    <p className={styles.stepBubbleText}>{step.desc}</p>
                  </div>
                </div>
              </motion.div>
              
              {index < steps.length - 1 && (
                <div className={styles.flowArrow}>
                  <ArrowRight size={24} className={styles.arrowIcon} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
