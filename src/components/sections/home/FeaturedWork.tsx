'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Globe, Shield, Smartphone, CreditCard } from 'lucide-react';
import styles from './FeaturedWork.module.css';

const OUTCOMES = [
  { icon: <Globe size={16} />,       text: 'Full booking engine with real-time availability' },
  { icon: <CreditCard size={16} />,  text: 'Razorpay payments with transaction-safe flow' },
  { icon: <Smartphone size={16} />,  text: 'WhatsApp OTP + booking confirmation + PDF voucher' },
  { icon: <Shield size={16} />,      text: 'Security-hardened admin panel — owner runs it alone' },
  { icon: <CheckCircle2 size={16} />,text: 'Google Lighthouse 90+ · LCP under 2.5s on mobile' },
];

const TECH_STACK = [
  'Node.js', 'Express', 'MySQL', 'Prisma', 'Docker',
  'Razorpay', 'WhatsApp API', 'Nginx', 'Hostinger VPS',
];

export default function FeaturedWork() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section className={styles.section} id="featured-work" ref={ref}>
      <div className="container">
        {/* Section header */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">Featured Work</span>
          <h2 className={styles.sectionTitle}>
            My most <span className="accent">complete</span> project — shipped live.
          </h2>
        </motion.div>

        {/* Main project card */}
        <motion.div
          className={styles.projectCard}
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Left: Story */}
          <div className={styles.storyCol}>
            <div className={styles.topMeta}>
              <span className="badge badge-emerald">
                <span className={styles.pulse} aria-hidden /> ✅ LIVE
              </span>
              <span className={styles.url}>
                <Globe size={12} />
                thehotelroyalpalace.com
              </span>
            </div>

            <h3 className={styles.projectName}>Hotel Royal Palace</h3>
            <p className={styles.projectLocation}>
              Bargarh, Odisha · Railway Station Road · Est. 2014
            </p>

            <p className={styles.projectStory}>
              A real, operating hotel — already on MakeMyTrip (3.7★/197 reviews),
              Goibibo (4.0★/340 reviews), JustDial (3.9★/1,072 reviews).
              The owner needed digital control: direct bookings, no OTA commissions,
              and an admin panel they could run without a developer.
            </p>

            <p className={styles.projectStory}>
              Built end-to-end from scratch — complete backend, booking engine, payments,
              guest communication, and admin panel. 
              <strong className={styles.highlight}> Budget: ₹15,000. Delivered: production-grade system.</strong>
            </p>

            {/* Outcome checklist */}
            <div className={styles.outcomes}>
              {OUTCOMES.map(({ icon, text }) => (
                <div key={text} className={styles.outcome}>
                  <span className={styles.outcomeIcon}>{icon}</span>
                  <span className={styles.outcomeText}>{text}</span>
                </div>
              ))}
            </div>

            {/* Tech stack */}
            <div className={styles.techRow}>
              <span className={styles.techLabel}>Stack:</span>
              <div className={styles.techTags}>
                {TECH_STACK.map((t) => (
                  <span key={t} className={styles.techTag}>{t}</span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className={styles.ctaRow}>
              <a
                href="https://thehotelroyalpalace.com"
                target="_blank"
                rel="noopener"
                className="btn-primary"
              >
                Visit Live Site <ArrowUpRight size={15} />
              </a>
              <Link href="/work/hotel-royal-palace" className="btn-secondary">
                Full Case Study →
              </Link>
            </div>
          </div>

          {/* Right: Visual mockup */}
          <div className={styles.visualCol}>
            <div className={styles.browserMock}>
              <div className={styles.browserBar}>
                <div className={styles.browserDots}>
                  <span /><span /><span />
                </div>
                <div className={styles.browserAddr}>
                  <Globe size={11} />
                  thehotelroyalpalace.com
                </div>
              </div>
              <div className={styles.browserContent}>
                {/* Mock hotel UI */}
                <div className={styles.mockHero}>
                  <div className={styles.mockHeroText}>
                    <div className={styles.mockBrandBar} />
                    <div className={styles.mockHeroH} />
                    <div className={styles.mockHeroSub} />
                  </div>
                </div>
                <div className={styles.mockBookingWidget}>
                  <div className={styles.mockWidgetTitle}>Book Your Stay</div>
                  <div className={styles.mockInputRow}>
                    <div className={styles.mockInput}><span>Check-In</span></div>
                    <div className={styles.mockInput}><span>Check-Out</span></div>
                    <div className={styles.mockInput}><span>Guests</span></div>
                  </div>
                  <div className={styles.mockBookBtn}>Search Rooms</div>
                </div>
                <div className={styles.mockRoomsRow}>
                  {['Deluxe Room', 'Executive Suite', 'Banquet Hall'].map((r) => (
                    <div key={r} className={styles.mockRoomCard}>
                      <div className={styles.mockRoomImg} />
                      <div className={styles.mockRoomName}>{r}</div>
                      <div className={styles.mockRoomPrice} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats floating cards */}
            <div className={styles.floatStats}>
              <div className={styles.floatStat}>
                <span className={styles.floatValue}>197+</span>
                <span className={styles.floatLabel}>MakeMyTrip Reviews</span>
              </div>
              <div className={styles.floatStat}>
                <span className={styles.floatValue}>1,072+</span>
                <span className={styles.floatLabel}>JustDial Reviews</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
