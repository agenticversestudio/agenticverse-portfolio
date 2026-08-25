'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Zap, Globe, BarChart2, ArrowRight, CheckCircle2, ChevronRight, 
  MessageSquare, Layers, HelpCircle, ChevronDown, Check
} from 'lucide-react';
import styles from './services.module.css';

// Goals chips definitions
const goals = [
  { id: 'leads', label: 'Get Customers', targetId: 'seo-geo' },
  { id: 'time', label: 'Save Time', targetId: 'automation' },
  { id: 'ai', label: 'Use AI', targetId: 'ai-agents' },
  { id: 'software', label: 'Build Software', targetId: 'web-development' },
];

export default function ServicesPageClient() {
  const [activeGoal, setActiveGoal] = useState<string | null>(null);
  const [openTech, setOpenTech] = useState<Record<string, boolean>>({
    ai: false,
    automation: false,
    web: false,
    seo: false,
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: 'ai-agent',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const toggleTech = (section: string) => {
    setOpenTech(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleGoalClick = (goalId: string, targetId: string) => {
    setActiveGoal(goalId);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project brief request from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company}\nInterest: ${formData.projectType}\n\nProblem Statement:\n${formData.message}`
    );
    window.location.href = `mailto:agenticversestudio@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className={styles.servicesPage}>
      {/* 1. HERO SECTION WITH SYSTEM MAP */}
      <section className={styles.hero}>
        <div className={styles.gridOverlay} aria-hidden />
        <div className="container">
          <div className={styles.heroLayout}>
            <div className={styles.heroContent}>
              <span className="eyebrow">Services &amp; Capabilities</span>
              <h1 className={styles.h1}>
                I build the systems
                <br />
                that move your
                <br />
                business forward.
              </h1>
              <p className={styles.sub}>
                From custom AI agents to full-stack web platforms, workflow automation, and GEO search rankings — built by Jaggu for real business outcomes.
              </p>
              <div className={styles.heroActions}>
                <a href="#brief" className="btn-primary">
                  Start a Project <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                </a>
              </div>
            </div>

            {/* Living System Diagram Visual */}
            <div className={styles.systemMapVisual}>
              <div className={styles.mapContainer}>
                {/* Central Node */}
                <div className={styles.centralNode}>
                  <div className={styles.nodeCore}>
                    <span>BUSINESS</span>
                    <strong>SYSTEM</strong>
                  </div>
                </div>

                {/* Animated Connecting Branches */}
                <div className={`${styles.node} ${styles.aiNode}`}>
                  <span className={styles.nodeBadge} style={{ '--color': '#8B5CF6' } as React.CSSProperties}>🟣 AI</span>
                </div>
                <div className={`${styles.node} ${styles.autoNode}`}>
                  <span className={styles.nodeBadge} style={{ '--color': '#22C55E' } as React.CSSProperties}>🟢 Automation</span>
                </div>
                <div className={`${styles.node} ${styles.webNode}`}>
                  <span className={styles.nodeBadge} style={{ '--color': '#3B82F6' } as React.CSSProperties}>🔵 Software</span>
                </div>
                <div className={`${styles.node} ${styles.growthNode}`}>
                  <span className={styles.nodeBadge} style={{ '--color': '#F59E0B' } as React.CSSProperties}>🟡 Growth</span>
                </div>

                {/* SVG connection lines with dashes representing signal transfer */}
                <svg className={styles.svgLines} viewBox="0 0 400 400" fill="none">
                  <path d="M 200 200 L 70 70" stroke="var(--c-hairline)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M 200 200 L 330 70" stroke="var(--c-hairline)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M 200 200 L 70 330" stroke="var(--c-hairline)" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M 200 200 L 330 330" stroke="var(--c-hairline)" strokeWidth="1.5" strokeDasharray="4 4" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHAT ARE YOU TRYING TO ACHIEVE (GOAL SELECTOR) */}
      <section className={styles.goalSelectorSection}>
        <div className="container">
          <div className={styles.selectorHeader}>
            <span className="eyebrow">Goal Selector</span>
            <h2 className={styles.selectorTitle}>What are you trying to achieve?</h2>
          </div>
          <div className={styles.selectorChips}>
            {goals.map(goal => (
              <button
                key={goal.id}
                className={`${styles.selectorChip} ${activeGoal === goal.id ? styles.activeChip : ''}`}
                onClick={() => handleGoalClick(goal.id, goal.targetId)}
              >
                <span>{goal.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICE EXPERIENCE BLOCKS */}

      {/* Service 01: AI Agent Development (Violet Theme) */}
      <section id="ai-agents" className={`${styles.serviceSection} ${activeGoal === 'ai' ? styles.highlightedSection : ''}`}>
        <div className="container">
          <div className={styles.serviceLayout}>
            {/* Left Content */}
            <div className={styles.serviceContent}>
              <div className={styles.serviceMeta}>
                <span className={styles.numBadge} style={{ '--theme-color': '#8B5CF6' } as React.CSSProperties}>01</span>
                <span className="eyebrow" style={{ color: '#8B5CF6' }}>AI workers</span>
              </div>
              <h2 className={styles.serviceTitle}>AI Agent Development</h2>
              <p className={styles.serviceSubtitle}>Give your business an AI worker.</p>
              <p className={styles.serviceDescription}>
                We deploy custom AI employees that perceive, decide, and act. They answer inquiries, qualify leads, and handle routine tickets 24/7 across your workflow.
              </p>

              {/* What you get */}
              <div className={styles.deliverables}>
                <h4 className={styles.delTitle}>Capabilities you acquire:</h4>
                <ul className={styles.delList}>
                  <li><CheckCircle2 size={16} style={{ color: '#8B5CF6' }} /> Multi-agent collaborative nodes</li>
                  <li><CheckCircle2 size={16} style={{ color: '#8B5CF6' }} /> Contextual memory databases</li>
                  <li><CheckCircle2 size={16} style={{ color: '#8B5CF6' }} /> Custom logic integrations</li>
                </ul>
              </div>

              {/* Tech Stack Collapsible */}
              <div className={styles.techStackContainer}>
                <button className={styles.techToggleBtn} onClick={() => toggleTech('ai')}>
                  Built with {openTech.ai ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {openTech.ai && (
                  <div className={styles.techList}>
                    <span>Claude API</span>
                    <span>OpenAI API</span>
                    <span>Supabase</span>
                    <span>FastAPI</span>
                  </div>
                )}
              </div>

              <div className={styles.priceEstimate}>
                <span>Starting from <strong>₹2 Lakh</strong></span>
              </div>

              <a href="#brief" className="btn-primary" style={{ background: '#8B5CF6' }}>
                Build an AI Agent
              </a>
            </div>

            {/* Right Interactive Diagram (Decision Loop) */}
            <div className={styles.serviceVisual}>
              <div className={styles.diagramCard} style={{ '--theme-glow': 'rgba(139, 92, 246, 0.15)' } as React.CSSProperties}>
                <div className={styles.diagramHeader}>
                  <span className={styles.visualIndicator} style={{ background: '#8B5CF6' }} />
                  <span>AI DECISION CORE</span>
                </div>
                <div className={styles.diagramNodes}>
                  <div className={styles.diagramNode}>
                    <span>User Query</span>
                  </div>
                  <div className={styles.connectorArrow}>&darr;</div>
                  <div className={styles.diagramNode} style={{ borderColor: '#8B5CF6', background: 'rgba(139, 92, 246, 0.05)' }}>
                    <strong style={{ color: '#8B5CF6' }}>✦ AI Worker Decision Engine</strong>
                  </div>
                  <div className={styles.connectorArrow}>&darr;</div>
                  <div className={styles.doubleNodeRow}>
                    <div className={styles.diagramNode}><span>WhatsApp Sync</span></div>
                    <div className={styles.diagramNode}><span>Supabase DB</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service 02: Workflow Automation (Green Theme) */}
      <section id="automation" className={`${styles.serviceSection} ${activeGoal === 'time' ? styles.highlightedSection : ''}`}>
        <div className="container">
          <div className={styles.serviceLayout}>
            {/* Left Content */}
            <div className={styles.serviceContent}>
              <div className={styles.serviceMeta}>
                <span className={styles.numBadge} style={{ '--theme-color': '#22C55E' } as React.CSSProperties}>02</span>
                <span className="eyebrow" style={{ color: '#22C55E' }}>Operations</span>
              </div>
              <h2 className={styles.serviceTitle}>Workflow Automation</h2>
              <p className={styles.serviceSubtitle}>Stop moving information manually.</p>
              <p className={styles.serviceDescription}>
                We connect your fragmented platforms—CRM, email, spreadsheets, and billing—into a centralized pipeline. Data flows instantly where it needs to go.
              </p>

              <div className={styles.deliverables}>
                <h4 className={styles.delTitle}>Capabilities you acquire:</h4>
                <ul className={styles.delList}>
                  <li><CheckCircle2 size={16} style={{ color: '#22C55E' }} /> Auto invoice calculations</li>
                  <li><CheckCircle2 size={16} style={{ color: '#22C55E' }} /> Immediate webhook pipelines</li>
                  <li><CheckCircle2 size={16} style={{ color: '#22C55E' }} /> Real-time status sync alerts</li>
                </ul>
              </div>

              {/* Tech Stack Collapsible */}
              <div className={styles.techStackContainer}>
                <button className={styles.techToggleBtn} onClick={() => toggleTech('automation')}>
                  Built with {openTech.automation ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {openTech.automation && (
                  <div className={styles.techList}>
                    <span>n8n</span>
                    <span>Rest APIs</span>
                    <span>Webhooks</span>
                    <span>Google Sheets</span>
                  </div>
                )}
              </div>

              <div className={styles.priceEstimate}>
                <span>Starting from <strong>₹1.5 Lakh</strong></span>
              </div>

              <a href="#brief" className="btn-primary" style={{ background: '#22C55E' }}>
                Automate Operations
              </a>
            </div>

            {/* Right Diagram: Before vs After */}
            <div className={styles.serviceVisual}>
              <div className={styles.beforeAfterGrid}>
                {/* Before */}
                <div className={styles.flowCardSmall}>
                  <div className={styles.cardHeaderSmall} style={{ color: '#ef4444' }}>❌ MANUAL (BEFORE)</div>
                  <div className={styles.manualPipeline}>
                    <span>Inquiry</span>
                    <span className={styles.connectorSmall}>&rarr;</span>
                    <span>WhatsApp</span>
                    <span className={styles.connectorSmall}>&rarr;</span>
                    <span>Excel</span>
                    <span className={styles.connectorSmall}>&rarr;</span>
                    <span>CRM Manual Log</span>
                  </div>
                </div>

                {/* After */}
                <div className={styles.flowCardSmall} style={{ borderColor: '#22C55E' }}>
                  <div className={styles.cardHeaderSmall} style={{ color: '#22C55E' }}>✅ AUTOMATED (AFTER)</div>
                  <div className={styles.automatedPipeline}>
                    <div className={styles.centralEngineNode}>
                      <span>🟢 Automation Engine</span>
                    </div>
                    <div className={styles.branchesRow}>
                      <span>WhatsApp</span>
                      <span>CRM</span>
                      <span>Slack</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service 03: Web Development (Blue Theme) */}
      <section id="web-development" className={`${styles.serviceSection} ${activeGoal === 'software' ? styles.highlightedSection : ''}`}>
        <div className="container">
          <div className={styles.serviceLayout}>
            {/* Left Content */}
            <div className={styles.serviceContent}>
              <div className={styles.serviceMeta}>
                <span className={styles.numBadge} style={{ '--theme-color': '#3B82F6' } as React.CSSProperties}>03</span>
                <span className="eyebrow" style={{ color: '#3B82F6' }}>Platforms</span>
              </div>
              <h2 className={styles.serviceTitle}>Web Development</h2>
              <p className={styles.serviceSubtitle}>Turn digital presence into an engine.</p>
              <p className={styles.serviceDescription}>
                We build Next.js applications, product SaaS frameworks, and custom internal systems. High performance, premium editorial UX, and robust code.
              </p>

              <div className={styles.deliverables}>
                <h4 className={styles.delTitle}>Capabilities you acquire:</h4>
                <ul className={styles.delList}>
                  <li><CheckCircle2 size={16} style={{ color: '#3B82F6' }} /> Responsive editorial design system</li>
                  <li><CheckCircle2 size={16} style={{ color: '#3B82F6' }} /> Instant Next.js static renders</li>
                  <li><CheckCircle2 size={16} style={{ color: '#3B82F6' }} /> Razorpay &amp; Supabase portals</li>
                </ul>
              </div>

              {/* Tech Stack Collapsible */}
              <div className={styles.techStackContainer}>
                <button className={styles.techToggleBtn} onClick={() => toggleTech('web')}>
                  Built with {openTech.web ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {openTech.web && (
                  <div className={styles.techList}>
                    <span>Next.js</span>
                    <span>TypeScript</span>
                    <span>Supabase</span>
                    <span>Vercel</span>
                  </div>
                )}
              </div>

              <div className={styles.priceEstimate}>
                <span>Starting from <strong>₹1 Lakh</strong></span>
              </div>

              <a href="#brief" className="btn-primary" style={{ background: '#3B82F6' }}>
                Start Web Project
              </a>
            </div>

            {/* Right Diagram: Browser UI mockup */}
            <div className={styles.serviceVisual}>
              <div className={styles.mockBrowserFrame}>
                <div className={styles.browserTop}>
                  <span className={styles.dot} /><span className={styles.dot} /><span className={styles.dot} />
                </div>
                <div className={styles.browserInnerContent}>
                  <div className={styles.mockLandingUI}>
                    <div className={styles.mockHeroText}>
                      <strong>Premium Website</strong>
                      <span>Conversion Nodes &bull; Fast</span>
                    </div>
                    <div className={styles.mockUIRow}>
                      <div className={styles.mockUIBlock}><span>UX Flow</span></div>
                      <div className={styles.mockUIBlock}><span>Checkout</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service 04: SEO / GEO Optimization (Yellow Theme) */}
      <section id="seo-geo" className={`${styles.serviceSection} ${activeGoal === 'leads' ? styles.highlightedSection : ''}`}>
        <div className="container">
          <div className={styles.serviceLayout}>
            {/* Left Content */}
            <div className={styles.serviceContent}>
              <div className={styles.serviceMeta}>
                <span className={styles.numBadge} style={{ '--theme-color': '#F59E0B' } as React.CSSProperties}>04</span>
                <span className="eyebrow" style={{ color: '#F59E0B' }}>Discovery</span>
              </div>
              <h2 className={styles.serviceTitle}>SEO / GEO Optimization</h2>
              <p className={styles.serviceSubtitle}>Be found where your customers search.</p>
              <p className={styles.serviceDescription}>
                GEO—Generative Engine Optimization—is the new SEO. We optimize your business visibility across traditional engines (Google) and AI platforms (ChatGPT, Gemini).
              </p>

              <div className={styles.deliverables}>
                <h4 className={styles.delTitle}>Capabilities you acquire:</h4>
                <ul className={styles.delList}>
                  <li><CheckCircle2 size={16} style={{ color: '#F59E0B' }} /> AI Search Citation building</li>
                  <li><CheckCircle2 size={16} style={{ color: '#F59E0B' }} /> Schema structure optimization</li>
                  <li><CheckCircle2 size={16} style={{ color: '#F59E0B' }} /> Citation index expansion</li>
                </ul>
              </div>

              {/* Tech Stack Collapsible */}
              <div className={styles.techStackContainer}>
                <button className={styles.techToggleBtn} onClick={() => toggleTech('seo')}>
                  Built with {openTech.seo ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                </button>
                {openTech.seo && (
                  <div className={styles.techList}>
                    <span>Google Console</span>
                    <span>AI Citation Indexes</span>
                    <span>Structured Data Schema</span>
                  </div>
                )}
              </div>

              <div className={styles.priceEstimate}>
                <span>Starting from <strong>₹25K / Month</strong></span>
              </div>

              <a href="#brief" className="btn-primary" style={{ background: '#F59E0B' }}>
                Improve Search Rankings
              </a>
            </div>

            {/* Right Diagram: Search Ecosystem Map */}
            <div className={styles.serviceVisual}>
              <div className={styles.searchEcosystemCard}>
                <div className={styles.ecosystemTitle}>SEARCH DISCOVERY NODES</div>
                <div className={styles.ecosystemNodes}>
                  <div className={styles.ecoRow}>
                    <div className={styles.ecoItem}><span>Google</span></div>
                    <div className={styles.ecoItem} style={{ borderColor: '#8B5CF6' }}><span>ChatGPT</span></div>
                    <div className={styles.ecoItem} style={{ borderColor: '#3B82F6' }}><span>Gemini</span></div>
                  </div>
                  <div className={styles.connectorArrow}>&darr;</div>
                  <div className={styles.ecoSystemCore}>
                    <strong>AgenticVerse Optimization Layer</strong>
                  </div>
                  <div className={styles.connectorArrow}>&darr;</div>
                  <div className={styles.ecoItem} style={{ borderColor: '#F59E0B', background: 'rgba(245, 158, 11, 0.05)' }}>
                    <span style={{ color: '#F59E0B', fontWeight: 'bold' }}>Qualified Lead Generated</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SYSTEM BUILDER SECTION */}
      <section className={styles.systemBuilder}>
        <div className="container">
          <div className={styles.builderLayout}>
            <div className={styles.builderContent}>
              <span className="eyebrow" style={{ color: 'var(--c-orange)' }}>Integrated Architecture</span>
              <h2 className={styles.builderTitle}>Need more than one service?</h2>
              <p className={styles.builderSubtitle}>We build connected systems.</p>
              <p className={styles.builderDesc}>
                We do not just hand over disconnected tools. We design a unified tech layer connecting your customer touchpoints to automation networks, databases, and generative models.
              </p>
            </div>
            
            {/* Central Architecture Visual */}
            <div className={styles.builderVisual}>
              <div className={styles.connectedNetCard}>
                <div className={styles.networkTitle}>AGENTICVERSE SYSTEM LAYER</div>
                <div className={styles.networkNet}>
                  <div className={styles.netLine} />
                  <div className={styles.netNode} style={{ background: '#8B5CF6' }} title="AI">AI</div>
                  <div className={styles.netNode} style={{ background: '#22C55E' }} title="Automation">Auto</div>
                  <div className={styles.netNode} style={{ background: '#3B82F6' }} title="Software">Web</div>
                  <div className={styles.netNode} style={{ background: '#06B6D4' }} title="Data">Data</div>
                  <div className={styles.netNode} style={{ background: '#F59E0B' }} title="Growth">SEO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICE BUNDLES */}
      <section className={styles.bundlesSection}>
        <div className="container">
          <div className={styles.bundlesHeader}>
            <span className="eyebrow">Service Bundles</span>
            <h2 className={styles.bundlesTitle}>What are you trying to achieve?</h2>
            <p className={styles.bundlesSubtitle}>Outcome-driven business packages designed to scale your operations.</p>
          </div>

          <div className={styles.bundlesGrid}>
            {/* Bundle 1 */}
            <div className={styles.bundleCard}>
              <span className={styles.bundleIcon}>📈</span>
              <h3 className={styles.bundleCardTitle}>Get More Customers</h3>
              <p className={styles.bundleCardDesc}>
                Everything you need to build credibility and convert leads automatically.
              </p>
              <div className={styles.bundleInclusions}>
                <span>✓ High-Performance Website</span>
                <span>✓ SEO / GEO Visibility Campaign</span>
                <span>✓ WhatsApp Lead capture webhook</span>
              </div>
              <a href="#brief" className="btn-secondary" style={{ marginTop: 'auto' }}>Select Outcome</a>
            </div>

            {/* Bundle 2 */}
            <div className={styles.bundleCard}>
              <span className={styles.bundleIcon}>⚡</span>
              <h3 className={styles.bundleCardTitle}>Save Your Team Time</h3>
              <p className={styles.bundleCardDesc}>
                Automate operations and repeat manual tasks so your crew focuses on product.
              </p>
              <div className={styles.bundleInclusions}>
                <span>✓ Workflow Automation Engine</span>
                <span>✓ AI Worker (Customer Support / Sales)</span>
                <span>✓ Real-time CRM synchronization</span>
              </div>
              <a href="#brief" className="btn-secondary" style={{ marginTop: 'auto' }}>Select Outcome</a>
            </div>

            {/* Bundle 3 */}
            <div className={styles.bundleCard}>
              <span className={styles.bundleIcon}>🧠</span>
              <h3 className={styles.bundleCardTitle}>Build a Smarter Business</h3>
              <p className={styles.bundleCardDesc}>
                Establish a proprietary digital engine that runs bookings and actions 24/7.
              </p>
              <div className={styles.bundleInclusions}>
                <span>✓ Custom Business Software / ERP</span>
                <span>✓ Intelligent AI decision node setup</span>
                <span>✓ Complete data integrations</span>
              </div>
              <a href="#brief" className="btn-secondary" style={{ marginTop: 'auto' }}>Select Outcome</a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROJECT BRIEF FORM */}
      <section id="brief" className={styles.formSection}>
        <div className="container">
          <div className={styles.formLayout}>
            <div className={styles.formLeft}>
              <span className="eyebrow">Tell us about your problem</span>
              <h2 className={styles.formTitle}>
                Let&apos;s build the <span className="accent">system</span>.
              </h2>
              <p className={styles.formSub}>
                Submit your operational bottlenecks. We will design a custom diagram mapping how to solve it with AI, automation, or software.
              </p>
              <div className={styles.promiseList}>
                <div className={styles.promiseItem}>
                  <Check size={16} style={{ color: 'var(--c-orange)' }} />
                  <span>Response within 24 hours</span>
                </div>
                <div className={styles.promiseItem}>
                  <Check size={16} style={{ color: 'var(--c-orange)' }} />
                  <span>Zero-cost initial systems assessment</span>
                </div>
                <div className={styles.promiseItem}>
                  <Check size={16} style={{ color: 'var(--c-orange)' }} />
                  <span>Custom architecture suggestion sketch included</span>
                </div>
              </div>
            </div>

            <div className={styles.formRight}>
              {submitted ? (
                <div className={styles.successState}>
                  <h3>Brief Received!</h3>
                  <p>Opening your local email client to submit the information to agenticversestudio@gmail.com.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.formGrid}>
                    <div className={styles.formGroup}>
                      <label htmlFor="name">Your Name</label>
                      <input
                        type="text"
                        id="name"
                        required
                        placeholder="Name"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label htmlFor="email">Work Email</label>
                      <input
                        type="email"
                        id="email"
                        required
                        placeholder="email@company.com"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="company">Company Name</label>
                    <input
                      type="text"
                      id="company"
                      required
                      placeholder="Company"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="projectType">Which system do you need?</label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={e => setFormData({ ...formData, projectType: e.target.value })}
                    >
                      <option value="ai-agent">AI Agent / Worker</option>
                      <option value="automation">Workflow Automation</option>
                      <option value="web-dev">Websites &amp; Software Platforms</option>
                      <option value="seo-geo">SEO / GEO Campaigns</option>
                      <option value="system-builder">Full Connected Business System</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="message">What bottleneck are we automating or building?</label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      placeholder="Describe your current manual tasks, sheets setups, or custom portal details..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                    Send Project Brief &rarr;
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
