'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './CTA.module.css';

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

const INITIAL: FormState = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
};

const SERVICES = [
  'AI Agents',
  'n8n Automation',
  'Full-Stack SaaS',
  'Micro-SaaS',
  'Social Media AI',
  'SEO & GEO',
  'Content Strategy',
  'Brand Identity',
  'Not sure yet',
];

const svgProps = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

const MailIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);
const PinIcon = () => (
  <svg {...svgProps}>
    <path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10Z" />
    <circle cx="12" cy="11" r="2" />
  </svg>
);
const ClockIcon = () => (
  <svg {...svgProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const CheckIcon = () => (
  <svg {...svgProps} width={40} height={40}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </svg>
);

export default function CTA() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [sent, setSent] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Project enquiry — ${form.service || 'General'} | ${form.company || form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nService: ${form.service}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:agenticversestudio@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section className={`${styles.cta} section`} id="contact">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.info}>
            <p className="eyebrow">Get in touch</p>
            <h2 className={styles.heading}>
              Let&apos;s build something that never <span className="accent">sleeps</span>.
            </h2>
            <p className={styles.sub}>
              Tell us what you&apos;re working on. We&apos;ll reply with a concrete plan —
              no generic pitches.
            </p>

            <div className={styles.details}>
              <a className={styles.detail} href="mailto:agenticversestudio@gmail.com">
                <span className={styles.detailIcon}><MailIcon /></span>
                <span>agenticversestudio@gmail.com</span>
              </a>
              <div className={styles.detail}>
                <span className={styles.detailIcon}><PinIcon /></span>
                <span>India · working globally</span>
              </div>
              <div className={styles.detail}>
                <span className={styles.detailIcon}><ClockIcon /></span>
                <span>We aim to reply within a day</span>
              </div>
            </div>
          </div>

          <div className={styles.formWrap}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  className={styles.success}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <span className={styles.successIcon}><CheckIcon /></span>
                  <h3 className={styles.successTitle}>Message ready</h3>
                  <p className={styles.successSub}>
                    Your email client should open with the message filled in. Hit send and
                    we&apos;ll take it from there.
                  </p>
                  <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={() => { setForm(INITIAL); setSent(false); }}
                  >
                    Compose another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className={styles.form}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  noValidate
                >
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="name">
                        Your name <span className={styles.req}>*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className={styles.input}
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        required
                        autoComplete="name"
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label} htmlFor="email">
                        Email <span className={styles.req}>*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className={styles.input}
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="company">
                      Company / project
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className={styles.input}
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Your company or project name"
                      autoComplete="organization"
                    />
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="service">
                      Service interested in
                    </label>
                    <select
                      id="service"
                      name="service"
                      className={`${styles.input} ${styles.select}`}
                      value={form.service}
                      onChange={handleChange}
                    >
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="message">
                      Tell us about your project <span className={styles.req}>*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      className={`${styles.input} ${styles.textarea}`}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="What are you building? What problem needs solving?"
                      required
                      rows={5}
                    />
                  </div>

                  <button type="submit" className={`btn-primary ${styles.submit}`}>
                    Send message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
