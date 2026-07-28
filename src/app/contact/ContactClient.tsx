'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './contact.module.css';

export default function ContactClient() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', projectType: '', budget: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const update = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[AgenticVerse] New Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nPhone: ${form.phone}\nProject Type: ${form.projectType}\nBudget: ${form.budget}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:agenticversestudio@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Get in Touch</span>
          <h1 className={styles.h1}>
            Let's build something <span className="accent">intelligent</span>.
          </h1>
          <p className={styles.sub}>
            Tell us what you're building, automating, or growing. We'll respond with an honest approach within 24 hours.
          </p>
        </div>
      </section>

      <section className={styles.main}>
        <div className="container">
          <div className={styles.layout}>
            {/* Info */}
            <div className={styles.info}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Contact Details</h3>
                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>📧</span>
                  <div>
                    <div className={styles.contactLabel}>Email</div>
                    <a href="mailto:agenticversestudio@gmail.com" className={styles.contactValue}>agenticversestudio@gmail.com</a>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <span className={styles.contactIcon}>🇮🇳</span>
                  <div>
                    <div className={styles.contactLabel}>Location</div>
                    <span className={styles.contactValue}>India (Serving Global)</span>
                  </div>
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>What to Expect</h3>
                <div className={styles.expectList}>
                  {[
                    ['⏱️', '24hr response', 'We review every inquiry same-day.'],
                    ['🎯', 'Honest assessment', 'We tell you if the project is right for us.'],
                    ['💬', 'No sales call', 'We discuss over email or meet when it makes sense.'],
                  ].map(([icon, title, desc]) => (
                    <div key={title as string} className={styles.expectItem}>
                      <span className={styles.expectIcon}>{icon}</span>
                      <div>
                        <div className={styles.expectTitle}>{title}</div>
                        <div className={styles.expectDesc}>{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Popular Starting Points</h3>
                <div className={styles.quickLinks}>
                  {[
                    { label: 'Browse Products', href: '/marketplace' },
                    { label: 'See Portfolio', href: '/portfolio' },
                    { label: 'View Services', href: '/services' },
                  ].map(l => (
                    <Link key={l.href} href={l.href} className={styles.quickLink}>{l.label} &rarr;</Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className={styles.formWrap}>
              {submitted ? (
                <div className={styles.success}>
                  <div className={styles.successIcon}>✓</div>
                  <h2>Message sent!</h2>
                  <p>Your email client should have opened. If it didn't, email us directly at agenticversestudio@gmail.com</p>
                  <button className="btn-secondary" onClick={() => setSubmitted(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formTitle}>
                    <h2>Start the conversation</h2>
                  </div>
                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label htmlFor="c-name">Name *</label>
                      <input id="c-name" type="text" required placeholder="Your name" value={form.name} onChange={e => update('name', e.target.value)} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="c-email">Email *</label>
                      <input id="c-email" type="email" required placeholder="you@company.com" value={form.email} onChange={e => update('email', e.target.value)} />
                    </div>
                  </div>
                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label htmlFor="c-company">Company</label>
                      <input id="c-company" type="text" placeholder="Your company" value={form.company} onChange={e => update('company', e.target.value)} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="c-phone">Phone</label>
                      <input id="c-phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => update('phone', e.target.value)} />
                    </div>
                  </div>
                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label htmlFor="c-type">Project Type *</label>
                      <select id="c-type" required value={form.projectType} onChange={e => update('projectType', e.target.value)}>
                        <option value="">Select type</option>
                        <option>AI Agent</option>
                        <option>Automation / n8n</option>
                        <option>Web Development</option>
                        <option>SEO / GEO</option>
                        <option>SaaS / Product</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="c-budget">Budget Range</label>
                      <select id="c-budget" value={form.budget} onChange={e => update('budget', e.target.value)}>
                        <option value="">Select range</option>
                        <option>Under ₹50K</option>
                        <option>₹50K – ₹2L</option>
                        <option>₹2L – ₹10L</option>
                        <option>₹10L+</option>
                        <option>Prefer to discuss</option>
                      </select>
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="c-message">Tell us about your project *</label>
                    <textarea id="c-message" required rows={6} placeholder="Describe the problem you're trying to solve, what tools you currently use, and any deadlines or requirements." value={form.message} onChange={e => update('message', e.target.value)} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ justifyContent: 'center', width: '100%' }}>
                    Send Message &rarr;
                  </button>
                  <p className={styles.formNote}>We respond within 24 hours. No spam, no cold calls.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
