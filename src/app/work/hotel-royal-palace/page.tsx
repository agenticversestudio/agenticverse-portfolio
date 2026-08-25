import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Globe, CheckCircle2, CreditCard, Smartphone, Shield, BarChart3, ArrowUpRight } from 'lucide-react';
import styles from './case-study.module.css';

export const metadata: Metadata = {
  title: 'Hotel Royal Palace — Case Study',
  description:
    'How Jaggu built a complete hotel booking system for Hotel Royal Palace, Bargarh — production website with Razorpay payments, WhatsApp OTP, and admin panel.',
};

const METRICS = [
  { value: '₹15K',     label: 'Budget',             note: 'Delivered enterprise-grade system' },
  { value: '3 Months', label: 'Built in',            note: 'From zero to production' },
  { value: '1,072+',   label: 'JustDial Reviews',    note: 'Already an established business' },
  { value: '100%',     label: 'Owner-operated',      note: 'No dev needed day-to-day' },
];

const FEATURES = [
  { icon: <Globe size={18} />,       title: 'Complete Website',       desc: 'Hotel identity, room gallery, amenities, location, about — all SEO-optimized pages.' },
  { icon: <BarChart3 size={18} />,   title: 'Booking Engine',         desc: 'Real-time availability calendar. Check-in/check-out date pickers. Room selection. Guest details form.' },
  { icon: <CreditCard size={18} />,  title: 'Razorpay Integration',   desc: 'Secure payment gateway — credit/debit cards, UPI, netbanking. Transaction-safe booking flow.' },
  { icon: <Smartphone size={18} />,  title: 'WhatsApp OTP',           desc: 'Guest number verified via WhatsApp OTP before booking confirmation. Auto WhatsApp confirmation message sent.' },
  { icon: <CheckCircle2 size={18} />,title: 'PDF Booking Voucher',    desc: 'Auto-generated PDF booking confirmation with QR code. Sent to guest email + downloadable.' },
  { icon: <Shield size={18} />,      title: 'Admin Panel',            desc: 'Role-based hotel management panel. View/manage bookings, guest data, revenue, room availability.' },
];

const STACK = [
  ['Frontend',       'HTML/CSS + Vanilla JS (SEO-first, no heavy framework)'],
  ['Backend',        'Node.js + Express — REST API architecture'],
  ['Database',       'MySQL + Prisma ORM — type-safe queries'],
  ['Auth',           'JWT + role-based access (admin, manager)'],
  ['Payments',       'Razorpay Payment Gateway — full webhook integration'],
  ['WhatsApp',       'WhatsApp Business Cloud API — OTP + confirmation'],
  ['Infrastructure', 'Docker + Nginx + Hostinger VPS'],
  ['PDF',            'Puppeteer — server-side PDF generation'],
];

export default function HotelRoyalPalaceCaseStudy() {
  return (
    <div className={styles.page}>
      <div className="container">

        {/* Back link */}
        <Link href="/work" className={styles.backLink}>
          <ArrowLeft size={16} /> All Projects
        </Link>

        {/* Header */}
        <header className={styles.caseHeader}>
          <div className={styles.headerMeta}>
            <span className="badge badge-emerald">
              <span className={styles.pulse} aria-hidden /> ✅ LIVE
            </span>
            <span className={styles.headerType}>Client Website + Booking Engine</span>
            <span className={styles.headerYear}>2025–2026</span>
          </div>

          <h1 className={styles.caseTitle}>Hotel Royal Palace</h1>
          <p className={styles.caseSub}>
            Bargarh, Odisha · Railway Station Road
          </p>

          <p className={styles.caseIntro}>
            A real, operating 3-star hotel already listed on MakeMyTrip (3.7★/197 reviews),
            Goibibo (4.0★/340 reviews), and JustDial (3.9★/1,072 reviews). The owner
            needed direct bookings — bypassing OTA commission cuts — and an admin panel
            they could run themselves. I built the entire system from scratch.
          </p>

          <div className={styles.headerActions}>
            <a
              href="https://thehotelroyalpalace.com"
              target="_blank"
              rel="noopener"
              className="btn-primary"
            >
              Visit Live Site <ArrowUpRight size={16} />
            </a>
            <a href="mailto:agenticversestudio@gmail.com" className="btn-secondary">
              Build Something Similar
            </a>
          </div>
        </header>

        {/* Metrics */}
        <div className={styles.metricsGrid}>
          {METRICS.map(({ value, label, note }) => (
            <div key={label} className={styles.metricCard}>
              <span className={styles.metricValue}>{value}</span>
              <span className={styles.metricLabel}>{label}</span>
              <span className={styles.metricNote}>{note}</span>
            </div>
          ))}
        </div>

        {/* Challenge */}
        <section className={styles.section}>
          <span className="eyebrow eyebrow-ash">The Challenge</span>
          <h2 className={styles.sectionTitle}>What the hotel owner needed</h2>
          <div className={styles.challengeGrid}>
            <div className={styles.challengeText}>
              <p>
                Hotel Royal Palace had strong offline reputation — over 1,000 JustDial reviews —
                but zero direct online booking capability. Every online booking went through
                MakeMyTrip or OYO, costing the owner 15–25% in commissions.
              </p>
              <p>
                The owner was non-technical. The system had to be simple enough to operate
                daily without any developer involvement. No fancy CMS, no complicated dashboards.
                Just: bookings come in, money hits the account, guests arrive.
              </p>
              <p>
                Budget was tight — <strong className={styles.highlight}>₹15,000</strong>.
                But the quality expected was production-grade. That&apos;s the kind of problem
                that requires an engineer who understands both the business and the code.
              </p>
            </div>
            <div className={styles.challengeStats}>
              {[
                ['15–25%', 'OTA commission cut per booking'],
                ['3.9★',   '1,072 JustDial reviews — proof of demand'],
                ['0',      'Direct online bookings before this project'],
              ].map(([val, desc]) => (
                <div key={desc} className={styles.challengeStat}>
                  <span className={styles.challengeStatVal}>{val}</span>
                  <span className={styles.challengeStatDesc}>{desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What was built */}
        <section className={styles.section}>
          <span className="eyebrow eyebrow-emerald">What Was Built</span>
          <h2 className={styles.sectionTitle}>Every module, from scratch</h2>
          <div className={styles.featuresGrid}>
            {FEATURES.map(({ icon, title, desc }) => (
              <div key={title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{icon}</div>
                <h4 className={styles.featureTitle}>{title}</h4>
                <p className={styles.featureDesc}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Visual Showcase Gallery */}
        <section className={styles.section}>
          <span className="eyebrow eyebrow-orange">Visual Showcase</span>
          <h2 className={styles.sectionTitle}>Real live interfaces</h2>
          <div className={styles.galleryGrid}>
            <div className={styles.galleryCard}>
              <div className={styles.galleryBar}>
                <span>thehotelroyalpalace.com — Homepage</span>
              </div>
              <img
                src="/images/hotel-royal-palace/homepage-full.png"
                alt="Hotel Royal Palace Homepage"
                className={styles.galleryImg}
              />
            </div>
            <div className={styles.galleryRow}>
              <div className={styles.galleryCard}>
                <div className={styles.galleryBar}>
                  <span>Rooms & Amenities</span>
                </div>
                <img
                  src="/images/hotel-royal-palace/rooms.png"
                  alt="Hotel Royal Palace Rooms"
                  className={styles.galleryImg}
                />
              </div>
              <div className={styles.galleryCard}>
                <div className={styles.galleryBar}>
                  <span>The Royal Leaf Restaurant</span>
                </div>
                <img
                  src="/images/hotel-royal-palace/restaurant.png"
                  alt="Hotel Royal Palace Restaurant"
                  className={styles.galleryImg}
                />
              </div>
              <div className={styles.galleryCard}>
                <div className={styles.galleryBar}>
                  <span>Direct Booking Engine</span>
                </div>
                <img
                  src="/images/hotel-royal-palace/booking.png"
                  alt="Hotel Royal Palace Booking Engine"
                  className={styles.galleryImg}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Tech stack */}
        <section className={styles.section}>
          <span className="eyebrow eyebrow-violet">Tech Stack</span>
          <h2 className={styles.sectionTitle}>Built on solid foundations</h2>
          <div className={styles.stackTable}>
            {STACK.map(([layer, detail]) => (
              <div key={layer} className={styles.stackRow}>
                <span className={styles.stackLayer}>{layer}</span>
                <span className={styles.stackDetail}>{detail}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className={styles.endCta}>
          <h3 className={styles.endCtaTitle}>
            Need something like this built?
          </h3>
          <p className={styles.endCtaDesc}>
            I build production-grade custom software for businesses of all sizes.
            Direct booking systems, ERPs, SaaS products — from scratch, on budget.
          </p>
          <a href="mailto:agenticversestudio@gmail.com" className="btn-primary">
            Email Jaggu → agenticversestudio@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
