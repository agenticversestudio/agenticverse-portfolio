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
| **Design ref** | `D:\Agenticverse\projects\portfolio-website\DESIGN_SYSTEM.md` (v2 — source of truth) |
| **Stitch export** | `stitch-exports/homepage-desktop.html` |

---

## Rules (for Claude working in this folder)

1. **Only work inside** `D:\Agenticverse\projects\portfolio-website\`
2. **Dark mode only** — warm-black background `#161316` (v2), never white/light theme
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

- **Warm Black (BG):** `#161316`
- **Signal Orange (accent):** `#FF6D29`
- **Bone (text):** `#ECE6DC`
- **Raised (cards):** `#1F1B1F` · **Ash (muted):** `#A39D94` · **Hairline:** `#3A343A`
- **Accent rule:** orange = one headline word + CTAs + link hover only (a scalpel, not a paintbrush)
- **Fonts:** Outfit (display) · Inter (body) · JetBrains Mono (labels/data)
- **Radius:** 8 / 12 / 16 / 24 / pill
- **Full system:** `DESIGN_SYSTEM.md` (single source of truth — never hardcode)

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
