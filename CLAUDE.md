# Agentic Verse — Portfolio Website

**Project:** Portfolio / agency website for agenticverse.in  
**Status:** In development  
**Last updated:** June 2026

---

## Project Info

| | |
|---|---|
| **Domain** | agenticverse.in |
| **Hosting** | Vercel (via GitHub auto-deploy) |
| **Stack** | Next.js 16 · TypeScript · Vanilla CSS · Framer Motion |
| **Framework** | App Router (`src/app/`) |
| **Brand ref** | `D:\Agenticverse\docs\branding\brand-guidelines.md` |
| **Design ref** | `D:\Agenticverse\projects\portfolio-website\DESIGN.md` |
| **Stitch export** | `stitch-exports/homepage-desktop.html` |

---

## Rules (for Claude working in this folder)

1. **Only work inside** `D:\Agenticverse\projects\portfolio-website\`
2. **Dark mode only** — background always `#0A0A0F`, never white/light theme
3. **Mobile-first** — build for mobile, enhance for desktop
4. **Vanilla CSS only** — no Tailwind, no CSS-in-JS, no styled-components
5. **Use CSS variables** from `src/app/globals.css` — never hardcode colors/fonts
6. **No inline styles** — always use CSS classes
7. **Framer Motion** for animations — no GSAP, no AOS
8. **TypeScript strict** — no `any` types

---

## Folder Structure

```
src/
  app/
    globals.css          # Brand CSS variables (source of truth for styles)
    layout.tsx           # Root layout — fonts, meta
    page.tsx             # Homepage (assembles section components)
  components/
    layout/
      Navbar.tsx
      Footer.tsx
    sections/
      Hero.tsx
      Services.tsx
      CaseStudies.tsx
      Stats.tsx
      CTA.tsx
    ui/
      Button.tsx
      Card.tsx
stitch-exports/
  homepage-desktop.html  # Stitch design reference — DO NOT MODIFY
```

---

## Brand Quick Ref

- **Primary BG:** `#0A0A0F`
- **Brand indigo:** `#6366F1`
- **Brand cyan:** `#22D3EE`
- **Gradient:** `linear-gradient(135deg, #6366F1, #22D3EE)`
- **Fonts:** Outfit (headings) · Inter (body) · JetBrains Mono (code)
- **Radius:** 8px / 12px / 16px / 24px

---

## Dev Commands

```bash
npm run dev      # localhost:3000
npm run build    # production build
npm run lint     # ESLint check
```

---

## Deploy Flow

1. Push to GitHub repo `agenticverse-portfolio` (main branch)
2. Vercel auto-deploys → agenticverse.in
