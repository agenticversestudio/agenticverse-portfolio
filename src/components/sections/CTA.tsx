'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MapPin, Clock, CheckCircle } from 'lucide-react';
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
  'Micro-SaaS Product',
  'Social Media AI',
  'SEO & GEO',
  'Content Strategy',
  'Brand Identity',
  'Not sure yet',
];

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
      `Project Enquiry — ${form.service || 'General'} | ${form.company || form.name}`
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
          {/* Left — info */}
          <div className={styles.info}>
            <p className={styles.eyebrow}>Get In Touch</p>
            <h2 className={styles.heading}>
              Let&apos;s build something{' '}
              <span className="gradient-text">that never sleeps.</span>
            </h2>
            <p className={styles.sub}>
              Tell us what you&apos;re working on. We&apos;ll respond within 24 hours with a concrete plan — no generic pitches.
            </p>

            <div className={styles.details}>
              <div className={styles.detail}>
                <Mail size={16} strokeWidth={1.5} className={styles.detailIcon} aria-hidden="true" />
                <span>agenticversestudio@gmail.com</span>
              </div>
              <div className={styles.detail}>
                <MapPin size={16} strokeWidth={1.5} className={styles.detailIcon} aria-hidden="true" />
                <span>India</span>
              </div>
              <div className={styles.detail}>
                <Clock size={16} strokeWidth={1.5} className={styles.detailIcon} aria-hidden="true" />
                <span>Response within 24 hours</span>
              </div>
            </div>
          </div>

          {/* Right — form or success */}
          <div className={styles.formWrap}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  className={styles.success}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <CheckCircle size={40} strokeWidth={1.5} className={styles.successIcon} aria-hidden="true" />
                  <h3 className={styles.successTitle}>Message sent!</h3>
                  <p className={styles.successSub}>
                    Your email client should open with the message ready. We&apos;ll reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    className={styles.resetBtn}
                    onClick={() => { setForm(INITIAL); setSent(false); }}
                  >
                    Send another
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
                        placeholder="Jagatmohan"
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
                      Company / Project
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

                  <button type="submit" className={styles.submit}>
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
