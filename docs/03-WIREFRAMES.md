# 03 — WIREFRAMES: AgenticVerse Premium Portfolio

> **Page-by-page wireframes** for every route. All content is **DB-driven** (CMS) — no hardcoded copy in components. Mobile-first (360px) → Desktop (1440px).

---

## Route Map

```
/                                    → Homepage
/services                            → Services Overview
/services/[slug]                     → Service Detail (8 services)
/products                            → Products Showcase
/products/[slug]                     → Product Detail
/work                                → Case Studies Index
/work/[slug]                         → Case Study Detail
/about                               → About / Founder Story
/contact                             → Contact + Lead Form
/blog                                → Blog Index (Phase 2)
/blog/[slug]                         → Blog Post
/legal/privacy                       → Privacy Policy
/legal/terms                         → Terms of Service
/legal/refund                        → Refund Policy
/legal/dpdp                          → DPDP Compliance
/admin/*                             → Admin Panel (separate)
```

---

## 1. Homepage (`/`) — The Money Page

### Mobile (360px) — Section Stack
```
┌─────────────────────────────────────┐
│ [Logo]                    [Menu]    │  ← Sticky Header (72px)
├─────────────────────────────────────┤
│                                     │
│   🟢 LIVE — AI से बात करके देखो      │  ← Live Badge (pulse)
│                                     │
│   Build AI Agents                   │  ← display-xl gradient-text
│   That Work For You                 │
│                                     │
│   हम बनाते हैं custom AI solutions  │  ← body-lg Hindi
│   जो आपका business चलाते हैं       │
│                                     │
│   ┌─────────────────┐ ┌───────────┐ │
│   │ 🎤 Talk to AI   │ │ Free Audit│ │  ← Primary + Secondary CTA
│   └─────────────────┘ └───────────┘ │
│                                     │
│        ╭──────────╮                 │
│       │   ◉◉◉    │  ← Voice Orb (idle, breathing)
│        ╰──────────╯                 │
│                                     │
│   ┌──────┐ ┌──────┐ ┌──────┐        │  ← StatBadges (verified only)
│   │ 50+  │ │ 12   │ │ 48hr │        │     Projects  Languages  Delivery
│   └──────┘ └──────┘ └──────┘        │
├─────────────────────────────────────┤
│  Same tech used by:                 │  ← TechProofBar (marquee)
│  [Meesho] [Cars24] [TVS] [PocketFM] │
│  ⚠️ Not our clients — they use      │
│     ElevenLabs technology           │
├─────────────────────────────────────┤
│  समझो → बनाओ → चलाओ → बढ़ाओ         │  ← ProcessSteps (4 cards)
│  ①       ②       ③       ④         │
├─────────────────────────────────────┤
│  Apne Business Ke Liye Try Karo     │  ← IndustryCardGrid (horizontal scroll)
│  ┌────────┐ ┌────────┐ ┌────────┐  │
│  │ 🏥     │ │ 📚     │ │ 🏠     │  │
│  │ Clinic │ │ Coach  │ │ Real   │  │
│  └────────┘ └────────┘ └────────┘  │
│  ┌────────┐ ┌────────┐             │
│  │ 🏨     │ │ 🚗     │             │
│  │ Hotel  │ │ Showrm │             │
│  └────────┘ └────────┘             │
├─────────────────────────────────────┤
│  Suniye, Ye Kaise Baat Karta Hai    │  ← DemoPreviewSection
│  ┌────────────────────────────────┐ │
│  │        ╭──────────╮           │ │
│  │       │   ◉◉◉    │  Voice Orb│ │
│  │        ╰──────────╯           │ │
│  │                                 │ │
│  │  "Namaste! ABC Clinic me...    │ │
│  │                                 │ │
│  │  [🎤 Abhi Baat Karo]  ← glow   │ │
│  └────────────────────────────────┘ │
│  कोई signup नहीं. कोई form नहीं.    │
├─────────────────────────────────────┤
│  Kya Milta Hai?                     │  ← FeatureGrid (6 cards, 2-col)
│  ┌────────────┐ ┌────────────┐     │
│  │ 📞 24/7    │ │ 📝 Lead    │     │
│  │ Call Hndl  │ │ Capture    │     │
│  └────────────┘ └────────────┘     │
│  ┌────────────┐ ┌────────────┐     │
│  │ 🌐 12 Lang │ │ 📊 Analytics│    │
│  └────────────┘ └────────────┘     │
│  ┌────────────┐ ┌────────────┐     │
│  │ 🗓️ Booking │ │ 🔄 CRM     │     │
│  └────────────┘ └────────────┘     │
├─────────────────────────────────────┤
│  Aapke Tools Se Connect Hota Hai    │  ← IntegrationMarquee (auto-scroll)
│  ← [Zoho] [HubSpot] [Exotel] [WhatsApp] →
│  [Google Sheets] [Calendly] [Razorpay] [n8n]
├─────────────────────────────────────┤
│  Simple Pricing. Ek Baar Ka Setup.  │  ← PricingPreview (3 cards)
│  ┌─────────┐ ┌─────────┐ ┌────────┐ │
│  │ LAUNCH  │ │ GROWTH ⭐│ │BUSINESS│ │
│  │ ₹15,000 │ │ ₹35,000 │ │₹75,000+│ │
│  └─────────┘ └─────────┘ └────────┘ │
├─────────────────────────────────────┤
│  Aksar Puche Jaane Wale Sawaal      │  ← FAQAccordion (schema.org)
│  ▶ Ye actually kaise kaam karta?    │
│  ▶ Kitna time lagta hai setup me?   │
│  ▶ Kya ye Odia me bol sakta hai?    │
│  ▶ Monthly kuch dena padega?        │
├─────────────────────────────────────┤
│  ┌─────────────────────────────────┐│  ← CTABanner (violet gradient)
│  │ Abhi Apne Business Ke Liye      ││
│  │ AI Agent Try Karo               ││
│  │ 15 seconds. No signup. No cost. ││
│  │ [🎤 Talk to AI] [📞 WhatsApp]   ││
│  └─────────────────────────────────┘│
├─────────────────────────────────────┤
│  Footer (4-col + WhatsApp + Theme)  │  ← Footer
└─────────────────────────────────────┘
```

### Desktop (1440px) — Key Differences
- **Hero:** Side-by-side — copy left (60%), Voice Orb right (40%), larger
- **Industry Cards:** 5-column grid, no scroll
- **Features:** 3×2 grid (6 cards)
- **Pricing Preview:** 3-column, Growth card elevated (scale 1.04)
- **FAQ:** 2-column accordion
- **Sticky CTA:** Bottom-right floating "🎤 Talk to AI" (not in header)

---

## 2. Services Overview (`/services`)

### Structure
```
Header
├─ Hero: "Services That Deliver Results"
│   Sub: "Har service custom-built. No templates. No monthly fees."
│   CTA: [Free AI Audit] [WhatsApp Chat]
├─ Service Grid (8 cards, responsive: 1/2/3/4 col)
│   Each Card:
│   ┌────────────────────────────────────┐
│   │ [Icon]  AI Receptionist            │
│   │      Never miss a call. 24/7.     │
│   │      Hindi + English. 48hr launch │
│   │      [View Details →]             │
│   │      ₹15,000 setup                │
│   └────────────────────────────────────┘
├─ "Custom Service?" CTA Card
│   "Don't see what you need? We build custom."
│   [Tell Us Your Use Case]
├─ Process Section (same 4-step as homepage)
├─ FAQ (service-specific, from CMS)
├─ CTABanner
Footer
```

### Service Slugs (8 total)
| Slug | Title (EN) | Title (HI) | Base Price |
|------|------------|------------|------------|
| `ai-receptionist` | AI Receptionist | AI रिसेप्शनिस्ट | ₹15,000 |
| `ai-sales-agent` | AI Sales Agent | AI सेल्स एजेंट | ₹25,000 |
| `appointment-booking` | Appointment Booking | अपॉइंटमेंट बुकिंग | ₹20,000 |
| `lead-capture` | Lead Capture | लीड कैप्चर | ₹20,000 |
| `after-hours` | After-Hours AI | आफ्टर-आवर्स AI | ₹18,000 |
| `multilingual` | Multilingual AI | बहुभाषी AI | ₹30,000 |
| `whatsapp-agent` | WhatsApp AI Agent | व्हाट्सएप AI एजेंट | ₹25,000 |
| `custom-workflow` | Custom Workflow | कस्टम वर्कफ्लो | ₹40,000+ |

---

## 3. Service Detail (`/services/[slug]`)

### Template (All 8 pages identical structure)
```
Header
├─ Hero (Service-specific)
│   H1: "AI Receptionist — Never Miss a Call"
│   H1-HI: "AI रिसेप्शनिस्ट — कोई कॉल मिस नहीं"
│   Sub: "24/7 call handling. Hindi + English. Live in 48 hours."
│   Badge: "From ₹15,000" + "No Monthly Fee"
│   CTA: [Free AI Audit] [Talk to AI Demo]
├─ "Ye Problem Pehchano" (3 Pain Points)
│   ┌─────────┐ ┌─────────┐ ┌─────────┐
│   │ 📞 Missed│ │ ⏰ After │ │ 😤 Lost │
│   │ Calls   │ │ Hours   │ │ Revenue │
│   └─────────┘ └─────────┘ └─────────┘
├─ "AI Kaise Solve Karta Hai" (Solution)
│   Visual: Mini flow diagram (SVG)
│   Steps: Call → AI Answers → Qualifies → Books/Forwards → CRM Sync
├─ "Kya Milta Hai" (4 Features with Icons)
│   2×2 grid, icon + title + 2-line desc
├─ "Apni Bhasha Me Baat Karo" (Language Demo)
│   LanguageChipRow (verified only)
│   [🎤 Try in Hindi] [🎤 Try in English] [🎤 Try in Tamil]
├─ "Kitna Lagega" (Pricing CTA)
│   Package card with inclusions
│   "Platform cost: ~₹2,000-9,000/mo (your account)"
│   [Get Quote] [WhatsApp]
├─ "Kaise Shuru Karein" (3-Step Process)
│   ① Free Audit Call → ② Custom Build → ③ Go Live (48hr)
├─ FAQ (service-specific, 6-8 items, schema.org)
├─ CTABanner
Footer
```

---

## 4. Products Showcase (`/products`)

### Structure
```
Header
├─ Hero: "Products We're Building"
│   Sub: "Internal tools → client products → open source"
│   Tag: "Honest status. No vaporware."
├─ Product Grid (cards, status badges)
│   ┌────────────────────────────────────────┐
│   │ [Logo] Agentic Call           [LIVE]   │  ← Green pulse badge
│   │ Voice AI calling for Indian SMBs       │
│   │ Next.js + ElevenLabs + Supabase        │
│   │ [View Details] [Live Demo]             │
│   └────────────────────────────────────────┘
│   ┌────────────────────────────────────────┐
│   │ [Logo] Content OS             [BETA]   │  ← Amber badge
│   │ n8n workflows for content automation  │
│   │ n8n + Gemini + Supabase                │
│   │ [View Details] [Join Waitlist]         │
│   └────────────────────────────────────────┘
│   ┌────────────────────────────────────────┐
│   │ [Logo] Instagram Growth Engine [ALPHA] │  ← Violet badge
│   │ Carousel + PDF lead magnet system      │
│   │ n8n + Instagram API + PDF generation   │
│   │ [View Details] [Request Access]        │
│   └────────────────────────────────────────┘
│   ┌────────────────────────────────────────┐
│   │ [Logo] HotelOS                 [DEV]   │  ← Gray badge
│   │ Hotel management on Google Apps Script │
│   │ Apps Script + Sheets + GST compliant   │
│   │ [View Details] [GitHub]                │
│   └────────────────────────────────────────┘
│   ┌────────────────────────────────────────┐
│   │ [Logo] IMS-ERP                   [CLIENT]│ ← Blue badge
│   │ Manufacturing ERP for Indian SMEs      │
│   │ Next.js + Node + PostgreSQL            │
│   │ [Case Study] [Client Portal]           │
│   └────────────────────────────────────────┘
├─ "Want to Build With Us?" CTA
│   "We take 2-3 client projects/quarter."
│   [Start a Project]
├─ Open Source Section
│   "Tools we've open-sourced"
│   Link cards to GitHub
├─ CTABanner
Footer
```

---

## 5. Product Detail (`/products/[slug]`)

### Template (Agentic Call example)
```
Header
├─ Hero
│   Badge: LIVE / BETA / ALPHA / DEV / CLIENT
│   H1: "Agentic Call"
│   Sub: "Done-for-you AI voice agents for Indian businesses"
│   Tech Stack Badges: [Next.js 15] [ElevenLabs] [Supabase] [Tailwind v4] [TypeScript]
│   Links: [Live Demo] [GitHub] [Case Study] [Pricing]
├─ "What It Does" (3-column value props)
├─ "Architecture" (interactive diagram - Mermaid/Excalidraw embed)
├─ "Features" (detailed, with screenshots/video)
├─ "Tech Deep Dive" (collapsible sections)
│   ├─ Frontend: Next.js 15, App Router, Server Actions
│   ├─ Voice: ElevenLabs Conversational AI
│   ├─ Database: PostgreSQL + Prisma + RLS
│   ├─ Auth: NextAuth v5 (magic link + OAuth)
│   ├─ Payments: Razorpay (hosted checkout)
│   └─ Deploy: Hostinger VPS + Caddy + Docker
├─ "Results / Metrics" (if LIVE)
│   Stats: Demo sessions, conversion rate, client count
├─ "Roadmap" (if not LIVE)
│   Timeline with status badges
├─ "Challenges & Learnings" (honest post-mortem style)
├─ Related Products (3 cards)
├─ CTABanner
Footer
```

---

## 6. Work / Case Studies (`/work`)

### Index Page
```
Header
├─ Hero: "Work That Speaks"
│   Sub: "Real clients. Real results. No fake testimonials."
├─ Filter Bar: [All] [AI Voice] [Web App] [Automation] [ERP] [Branding]
├─ Case Study Grid (masonry, varying heights)
│   Each Card:
│   ┌────────────────────────────────────┐
│   │ [Thumbnail: 16:9, hover zoom]      │
│   ├────────────────────────────────────┤
│   │ [Tag] AI Voice Agent     [Clinic]  │
│   │ "40% more appointments in 30 days" │
│   │ Dr. Sharma Clinic, Bargarh         │
│   │ [Read Case Study →]                │
│   └────────────────────────────────────┘
├─ "No case studies yet?" Empty State
│   "We're building our first founding clients."
│   "Could be you." → [Free AI Audit]
├─ CTABanner
Footer
```

### Detail Page (`/work/[slug]`)
```
Header
├─ Hero
│   Badge: [AI Voice] [Healthcare] [Bargarh]
│   H1: "Dr. Sharma Clinic — 40% More Appointments"
│   Meta: "AI Receptionist • ₹15K Setup • Live in 48hr"
│   Hero Image: Full-width screenshot/video
├─ "The Challenge" (Client quote + context)
├─ "The Solution" (What we built, with screenshots)
├─ "Technical Approach" (Architecture diagram + stack)
├─ "Results" (Metrics dashboard style)
│   ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│   │ +40% │ │ 24/7 │ │ <2s  │ │ 4.8★ │
│   │ Appts│ │ Cover│ │ Resp │ │ Rating│
│   └──────┘ └──────┘ └──────┘ └──────┘
├─ "Client Testimonial" (Video or text + photo)
├─ "Project Timeline" (Gantt-style)
├─ "Tech Stack" (Badges with versions)
├─ "Next Steps" (Care plan, future phases)
├─ Related Work (3 cards)
├─ CTABanner
Footer
```

---

## 7. About (`/about`)

### Structure
```
Header
├─ Hero: "Built by Jagatmohan Padhan"
│   Photo: Founder portrait (right, desktop) / above (mobile)
│   Sub: "AI-first builder from Bargarh, Odisha. Building tools that replace busywork."
├─ "My Story" (Editorial layout, asymmetric)
│   Timeline: 2020 (started coding) → 2022 (first AI project) → 2024 (AgenticVerse) → 2026 (now)
├─ "What I Believe" (3 pillars)
│   ┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│   │ Code >      │ │ Done-for-you│ │ Local-first │
│   │ No-code     │ │ > DIY       │ │ > Global    │
│   └─────────────┘ └─────────────┘ └─────────────┘
├─ "Tech Stack I Use" (Visual cloud)
│   Next.js, TypeScript, Tailwind, Supabase, ElevenLabs, n8n, Vercel, Docker
├─ "Currently Building" (Status cards)
│   Agentic Call (Live) • Content OS (Beta) • Instagram Engine (Alpha)
├─ "Work With Me"
│   [Hire Me] [Book Audit] [WhatsApp] [Email]
├─ Personal Links (GitHub, Twitter, LinkedIn, Instagram)
├─ CTABanner
Footer
```

---

## 8. Contact (`/contact`)

### Structure
```
Header
├─ Hero: "Let's Build Something"
│   Sub: "Free AI Audit. 15-minute call. No obligation."
├─ Two-Column Layout
│   LEFT: Contact Form
│   ┌────────────────────────────────────┐
│   │ Name          [________________]   │
│   │ Phone/WhatsApp [________________]   │  ← +91 prefix
│   │ Business Name [________________]   │
│   │ City          [________________]   │
│   │ Service       [Select ▼]           │  ← From CMS
│   │ Message       [________________]   │  ← Textarea
│   │                              [Submit]│
│   └────────────────────────────────────┘
│   RIGHT: Direct Channels
│   ┌────────────────────────────────────┐
│   │ 📞  Call/WhatsApp                  │
│   │ +91-XXXXXXXXXX                     │
│   │                                    │
│   │ 📧  Email                          │
│   │ hello@agenticverse.in              │
│   │                                    │
│   │ 📍  Location                       │
│   │ Bargarh, Odisha, India             │
│   │                                    │
│   │ ⏰  Response Time                  │
│   │ Usually within 2 hours             │
│   │                                    │
│   │ [📅 Book Free Audit → Cal.com]    │
│   └────────────────────────────────────┘
├─ FAQ (contact-specific: "What happens after audit?", "Do you sign NDA?", etc.)
├─ CTABanner
Footer
```

---

## 9. Blog (`/blog`) — Phase 2

### Index
```
Header
├─ Hero: "Insights & Build Logs"
├─ Featured Post (large card, latest)
├─ Post Grid (standard cards)
│   Each: Thumbnail + Category + Title + Excerpt + Read Time + Date
├─ Categories Sidebar (sticky on desktop)
│   [AI Voice] [Automation] [Build Logs] [Business] [Tech Deep Dives]
├─ Newsletter Signup (inline)
├─ CTABanner
Footer
```

### Post (`/blog/[slug]`)
```
Header
├─ Article Header
│   Category Badge + Title + Read Time + Date + Author
│   Hero Image (full-width)
├─ Table of Contents (sticky right sidebar, desktop)
├─ Article Body (MDX, syntax highlighted code blocks)
│   - H2/H3 with anchor links
│   - Callout boxes (Tip, Warning, Note)
│   - Embedded demos (CodePen, video)
├─ "Share This" (Twitter, LinkedIn, WhatsApp)
├─ Author Bio Card
├─ Related Posts (3)
├─ Newsletter Signup
├─ CTABanner
Footer
```

---

## 10. Legal Pages (`/legal/*`)

### Shared Template
```
Header (minimal, no sticky CTA)
├─ Hero: Page Title + "Last Updated: DATE"
├─ Content (MDX from CMS, prose styling)
│   - Clear headings
│   - Numbered sections
│   - Bold key terms
│   - Hindi summary at top for Privacy/Terms
├─ "Questions?" → Contact link
├─ Footer (minimal)
```

### Specific Pages
| Page | Key Sections |
|------|--------------|
| `/legal/privacy` | Data collected, purpose, sharing, rights, cookies, contact |
| `/legal/terms` | Service scope, fees, IP, liability, termination, governing law |
| `/legal/refund` | Eligibility, process, timeline, exceptions |
| `/legal/dpdp` | DPDP Act compliance, data principal rights, grievance officer |

---

## 11. Admin Panel (`/admin/*`) — Separate App

### Routes
```
/admin/login                    → Magic link auth
/admin/dashboard                → Overview stats
/admin/services                 → CRUD services
/admin/packages                 → CRUD packages
/admin/industries               → CRUD industries
/admin/faqs                     → CRUD FAQs
/admin/demo-agents              → CRUD demo agents
/admin/leads                    → Kanban + list + detail
/admin/analytics                → Demo sessions, conversions
/admin/settings                 → Site settings, SEO, integrations
/admin/users                    → Team members (future)
```

### Design
- Light mode default (admin preference)
- Sidebar navigation (collapsible)
- Data tables with sort/filter/paginate
- Inline editing for simple fields
- Modal for complex forms
- Audit log for all changes

---

## 12. Special Pages

### 404 Page
```
┌─────────────────────────────────────┐
│                                     │
│        404                          │  ← display-xl, gradient text
│                                     │
│   Page not found. But our AI is.    │
│                                     │
│   [🎤 Talk to AI]  [← Go Home]      │
│                                     │
│        ╭──────────╮                 │
│       │   ◉◉◉    │
│        ╰──────────╯                 │
│                                     │
└─────────────────────────────────────┘
```

### 500 Page
```
┌─────────────────────────────────────┐
│                                     │
│        500                          │
│                                     │
│   Something broke. We've been       │
│   notified. Try again in a moment.  │
│                                     │
│   [← Go Home]  [📞 WhatsApp Support]│
│                                     │
└─────────────────────────────────────┘
```

### Offline Page (PWA)
```
┌─────────────────────────────────────┐
│                                     │
│   You're Offline                    │
│                                     │
│   Cached pages still work.          │
│   Demo needs connection.            │
│                                     │
│   [Retry Connection]                │
│                                     │
└─────────────────────────────────────┘
```

---

## 13. Responsive Breakpoint Behavior

| Component | ≤360px | 361-640px | 641-1024px | 1025-1440px | ≥1441px |
|-----------|--------|-----------|------------|-------------|---------|
| Hero | Stacked | Stacked | Side-by-side | Side-by-side (larger) | Side-by-side (max) |
| Industry Cards | Horizontal scroll | 2-col | 3-col | 5-col | 5-col |
| Feature Grid | 1-col | 2-col | 2-col | 3-col | 3-col |
| Service Grid | 1-col | 1-col | 2-col | 3-col | 4-col |
| Pricing | 1-col | 1-col | 2-col | 3-col | 3-col |
| Footer | 1-col | 2-col | 2-col | 4-col | 4-col |
| Nav | Hamburger | Hamburger | Hamburger | Full + Mega | Full + Mega |
| Sticky CTA | Bottom bar | Bottom bar | Floating BR | Floating BR | Floating BR |

---

## 14. Content Management (CMS Fields)

### Service (DB Model)
```typescript
interface Service {
  slug: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  shortDescEn: string;      // Card preview
  shortDescHi: string;
  icon: string;             // Lucide icon name
  basePrice: number;        // Paise
  deliveryHours: number;    // 48
  languages: string[];      // ['hindi', 'english', 'tamil']
  features: Feature[];      // {icon, titleEn, titleHi, descEn, descHi}
  painPoints: PainPoint[];  // {icon, titleEn, titleHi, descEn, descHi}
  faqs: FAQ[];              // {questionEn, questionHi, answerEn, answerHi}
  ctaTextEn: string;
  ctaTextHi: string;
  isActive: boolean;
  displayOrder: number;
}
```

### Product (DB Model)
```typescript
interface Product {
  slug: string;
  name: string;
  tagline: string;
  status: 'LIVE' | 'BETA' | 'ALPHA' | 'DEV' | 'CLIENT' | 'ARCHIVED';
  description: string;
  longDescription: string;  // MDX
  logo: string;             // Image path
  techStack: string[];      // ['Next.js', 'ElevenLabs', ...]
  repoUrl?: string;
  demoUrl?: string;
  caseStudyUrl?: string;
  pricingUrl?: string;
  metrics?: Metric[];       // {label, value, change}
  roadmap?: RoadmapItem[];  // {title, status, targetDate}
  challenges?: string;      // MDX
  displayOrder: number;
}
```

### Case Study (DB Model)
```typescript
interface CaseStudy {
  slug: string;
  clientName: string;
  industry: string;
  location: string;
  serviceSlug: string;      // Ref to Service
  headline: string;         // "40% More Appointments"
  tagline: string;          // "AI Receptionist • ₹15K • 48hr"
  heroImage: string;
  challenge: string;        // MDX
  solution: string;         // MDX
  technicalApproach: string; // MDX
  metrics: Metric[];
  testimonial: {
    quote: string;
    authorName: string;
    authorRole: string;
    authorPhoto: string;
    videoUrl?: string;
  };
  timeline: TimelineEvent[];
  techStack: string[];
  nextSteps: string;        // MDX
  isPublished: boolean;
  publishedAt: Date;
}
```

---

## 15. SEO & Metadata (Per Page)

| Page | Title Template | Description | OG Image | JSON-LD |
|------|----------------|-------------|----------|---------|
| `/` | AgenticVerse — AI Agents for Indian Business | Build custom AI voice agents... | `/og-home.webp` | Organization + WebSite |
| `/services` | Services — AgenticVerse | 8 done-for-you AI services... | `/og-services.webp` | ServiceCatalog |
| `/services/[slug]` | {title} — AgenticVerse | {shortDesc} | `/og-service-{slug}.webp` | Service |
| `/products` | Products — AgenticVerse | Tools we're building... | `/og-products.webp` | ItemList |
| `/products/[slug]` | {name} — AgenticVerse | {tagline} | `/og-product-{slug}.webp` | SoftwareApplication |
| `/work` | Case Studies — AgenticVerse | Real results from real clients... | `/og-work.webp` | ItemList |
| `/work/[slug]` | {headline} — AgenticVerse | {tagline} | `/og-case-{slug}.webp` | CaseStudy |
| `/about` | About Jagatmohan Padhan — AgenticVerse | AI builder from Bargarh... | `/og-about.webp` | Person |
| `/contact` | Contact — AgenticVerse | Book a free AI audit... | `/og-contact.webp` | ContactPage |
| `/blog` | Blog — AgenticVerse | Insights on AI, automation... | `/og-blog.webp` | Blog |
| `/blog/[slug]` | {title} — AgenticVerse | {excerpt} | `/og-post-{slug}.webp` | BlogPosting |

---

*End of Wireframes. All component specs in `02-COMPONENT_INVENTORY.md`. Frontend architecture in `04-FRONTEND_ARCHITECTURE.md`.*