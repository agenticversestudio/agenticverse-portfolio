'use client';
import { useState } from 'react';
import Link from 'next/link';
import { services } from '@/lib/services';
import styles from './services.module.css';

export default function ServicesPageClient() {
  const [formData, setFormData] = useState({
    name: '', email: '', company: '',
    projectType: '', budget: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New Project Brief from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nProject Type: ${formData.projectType}\nBudget: ${formData.budget}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:agenticversestudio@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <span className="eyebrow">Services</span>
          <h1 className={styles.h1}>
            We build systems that <span className="accent">work for you</span>.
          </h1>
          <p className={styles.sub}>
            From AI agents to SEO campaigns, every service is designed to produce measurable business results.
            No hourly rates. No vague deliverables.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="section">
        <div className="container">
          <div className={styles.servicesList}>
            {services.map(service => (
              <div key={service.slug} id={service.slug} className={styles.serviceBlock}>
                <div className={styles.serviceLeft}>
                  <span className={styles.serviceIcon}>{service.icon}</span>
                  <span className="eyebrow">{service.category}</span>
                  <h2 className={styles.serviceTitle}>{service.title}</h2>
                  <p className={styles.serviceTagline}>{service.tagline}</p>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <div className={styles.servicePrice}>
                    <span className={styles.priceLbl}>Starting at</span>
                    <span className={styles.priceVal}>{service.priceRange}</span>
                  </div>
                </div>
                <div className={styles.serviceRight}>
                  <div className={styles.deliverables}>
                    <h3 className={styles.delTitle}>What you get</h3>
                    <ul className={styles.delList}>
                      {service.deliverables.map(d => (
                        <li key={d} className={styles.delItem}>
                          <span className={styles.delCheck}>✓</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.techStack}>
                    <h3 className={styles.delTitle}>Tech stack</h3>
                    <div className={styles.techTags}>
                      {service.tech.map(t => (
                        <span key={t} className={styles.techTag}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <Link href="/contact" className="btn-primary">{service.ctaLabel} &rarr;</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Brief Form */}
      <section className={styles.formSection}>
        <div className="container">
          <div className={styles.formLayout}>
            <div className={styles.formLeft}>
              <span className="eyebrow">Let's Discuss</span>
              <h2 className={styles.formTitle}>
                Tell us about <span className="accent">your project</span>.
              </h2>
              <p className={styles.formSub}>
                Fill in this brief. We'll review it and respond within 24 hours with a preliminary approach and honest assessment.
              </p>
              <div className={styles.promise}>
                <div className={styles.promiseItem}>
                  <span>⚡</span>
                  <span>Response within 24 hours</span>
                </div>
                <div className={styles.promiseItem}>
                  <span>🎯</span>
                  <span>Honest scope assessment, no upselling</span>
                </div>
                <div className={styles.promiseItem}>
                  <span>🔒</span>
                  <span>NDA available on request</span>
                </div>
              </div>
            </div>

            <div className={styles.formRight}>
              {submitted ? (
                <div className={styles.success}>
                  <span className={styles.successIcon}>✓</span>
                  <h3>Brief sent!</h3>
                  <p>Your email client should have opened. If not, email us directly at agenticversestudio@gmail.com</p>
                  <button className={styles.resetBtn} onClick={() => setSubmitted(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label htmlFor="svc-name">Name *</label>
                      <input id="svc-name" type="text" required placeholder="Your name"
                        value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="svc-email">Email *</label>
                      <input id="svc-email" type="email" required placeholder="you@company.com"
                        value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label htmlFor="svc-company">Company / Business</label>
                    <input id="svc-company" type="text" placeholder="Your company name"
                      value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} />
                  </div>
                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label htmlFor="svc-type">Project Type *</label>
                      <select id="svc-type" required value={formData.projectType}
                        onChange={e => setFormData({...formData, projectType: e.target.value})}>
                        <option value="">Select type</option>
                        <option>AI Agent</option>
                        <option>Automation / n8n</option>
                        <option>Web Development</option>
                        <option>SEO / GEO</option>
                        <option>SaaS Product</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className={styles.field}>
                      <label htmlFor="svc-budget">Budget Range</label>
                      <select id="svc-budget" value={formData.budget}
                        onChange={e => setFormData({...formData, budget: e.target.value})}>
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
                    <label htmlFor="svc-message">Tell us about your project *</label>
                    <textarea id="svc-message" required rows={5} placeholder="What problem are you trying to solve? What do you currently use? What's the deadline?"
                      value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Project Brief &rarr;
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
