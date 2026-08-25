# 01 — DESIGN SYSTEM: AgenticVerse Premium Portfolio

> **Source of truth** for all visual, motion, and interaction decisions. Every component, page, and animation references this document.

---

## 1. Brand Identity

### 1.1 Core Philosophy
**"AI-first tech company that builds with code, not templates."**  
The design must feel: **technical but human, premium but accessible, dark but warm.**

### 1.2 Logo System (Adaptive Identity)
| Variant | Use Case | Spec |
|---------|----------|------|
| **Primary** | Website hero, print, large screens | Full lockup: Icon + Wordmark "AgenticVerse" |
| **Icon Mark** | Favicon, app icon, social avatar, mobile nav | Geometric "AV" monogram in gradient |
| **Wordmark** | Footer, email signature, tight spaces | "AgenticVerse" in Space Grotesk SemiBold |
| **Animated** | Hero entrance, loading states | Orb pulse → expands to logo |

**Icon Concept:** Interlocking "A" and "V" forming a neural pathway / circuit trace — represents "agentic" (autonomous) + "verse" (universe of agents).

---

## 2. Color System

### 2.1 Design Tokens (CSS Variables)
```css
:root {
  /* === BASE LAYER (Primitive) === */
  --color-ink-950: #050609;      /* Deepest background - near black */
  --color-ink-900: #0A0B10;      /* Primary surface */
  --color-ink-800: #111318;      /* Elevated surface */
  --color-ink-700: #1A1D24;      /* Card surface */
  --color-ink-600: #242830;      /* Border / divider */
  --color-ink-500: #3A3F4B;      /* Muted text */
  --color-ink-400: #5C6370;      /* Placeholder text */
  --color-ink-300: #8B919E;      /* Secondary text */
  --color-ink-200: #C4C8D1;      /* Body text (dark mode) */
  --color-ink-100: #E8EAED;      /* Heading text (dark mode) */
  --color-ink-50:  #F8F9FA;      /* Pure white alternative */

  /* === BRAND GRADIENT SYSTEM === */
  --gradient-brand-primary: linear-gradient(135deg, #5B47F5 0%, #8B5CF6 50%, #A855F7 100%);
  --gradient-brand-secondary: linear-gradient(135deg, #2DD4A7 0%, #10B981 50%, #059669 100%);
  --gradient-brand-tertiary: linear-gradient(135deg, #F97316 0%, #FB923C 50%, #FBBF24 100%);
  --gradient-brand-quaternary: linear-gradient(135deg, #EC4899 0%, #F472B6 50%, #F9A8D4 100%);

  /* === ACCENT COLORS (Semantic) === */
  --color-accent-violet: #5B47F5;      /* Primary brand */
  --color-accent-mint: #2DD4A7;        /* Success / AI / growth */
  --color-accent-amber: #F97316;       /* Warning / energy */
  --color-accent-rose: #EC4899;        /* Creative / highlight */
  --color-accent-cyan: #06B6D4;        /* Info / technical */
  --color-accent-red: #EF4444;         /* Error / destructive */

  /* === SURFACE ELEVATION (with subtle gradients) === */
  --surface-base: var(--color-ink-900);
  --surface-elevated: var(--color-ink-800);
  --surface-card: var(--color-ink-700);
  --surface-card-hover: #1E2129;
  --surface-border: var(--color-ink-600);
  --surface-border-strong: var(--color-ink-500);

  /* === GLOW / SHADOW SYSTEM === */
  --glow-violet: 0 0 40px rgba(91, 71, 245, 0.3);
  --glow-mint: 0 0 40px rgba(45, 212, 167, 0.3);
  --glow-amber: 0 0 40px rgba(249, 115, 22, 0.3);
  --glow-rose: 0 0 40px rgba(236, 72, 153, 0.3);
  --glow-subtle: 0 4px 24px rgba(0, 0, 0, 0.4);
  --glow-card: 0 8px 32px rgba(0, 0, 0, 0.5);
  --glow-card-hover: 0 16px 48px rgba(0, 0, 0, 0.6);

  /* === TEXT COLORS === */
  --text-primary: var(--color-ink-100);
  --text-secondary: var(--color-ink-300);
  --text-muted: var(--color-ink-500);
  --text-inverse: var(--color-ink-950);
  --text-link: var(--color-accent-violet);
  --text-link-hover: #8B5CF6;

  /* === SEMANTIC STATUS === */
  --status-success: var(--color-accent-mint);
  --status-warning: var(--color-accent-amber);
  --status-error: var(--color-accent-red);
  --status-info: var(--color-accent-cyan);
  --status-live: #00FF88;  /* Pulsing live indicator */

  /* === TRANSITIONS === */
  --transition-fast: 120ms ease-out;
  --transition-base: 200ms ease-out;
  --transition-slow: 320ms ease-out;
  --transition-spring: 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### 2.2 Light Mode Overrides (System Preference)
```css
@media (prefers-color-scheme: light) {
  :root:not(.force-dark) {
    --color-ink-950: #F8F9FA;
    --color-ink-900: #FFFFFF;
    --color-ink-800: #F1F3F5;
    --color-ink-700: #E9ECEF;
    --color-ink-600: #DEE2E6;
    --color-ink-500: #ADB5BD;
    --color-ink-400: #868E96;
    --color-ink-300: #495057;
    --color-ink-200: #343A40;
    --color-ink-100: #212529;
    --color-ink-50:  #000000;

    --text-primary: var(--color-ink-100);
    --text-secondary: var(--color-ink-300);
    --text-muted: var(--color-ink-500);

    --surface-border: var(--color-ink-600);
    --surface-border-strong: var(--color-ink-500);

    --glow-subtle: 0 4px 24px rgba(0, 0, 0, 0.08);
    --glow-card: 0 8px 32px rgba(0, 0, 0, 0.1);
    --glow-card-hover: 0 16px 48px rgba(0, 0, 0, 0.15);
  }
}
```

### 2.3 Gradient Usage Rules
| Gradient | Where Used | Never Used For |
|----------|------------|----------------|
| `brand-primary` | Primary CTAs, hero headlines, logo, active nav | Body text, borders, backgrounds |
| `brand-secondary` | Success states, AI badges, mint-themed sections | Error states, warnings |
| `brand-tertiary` | Energy/creative sections, accent cards | Primary actions |
| `brand-quaternary` | Creative showcase, hover highlights | Text, functional UI |

**Rule:** Maximum 2 gradient types per viewport. Gradients are **functional**, not decorative.

---

## 3. Typography

### 3.1 Font Stack
```css
/* Headlines - Space Grotesk (Variable) */
--font-display: 'Space Grotesk', 'Inter', system-ui, sans-serif;
/* Supports: wght 300-700, variable axis */

/* Body - Inter (Variable) */
--font-body: 'Inter', 'Space Grotesk', system-ui, sans-serif;
/* Supports: wght 300-700, variable axis, opsz */

/* Code / Technical - JetBrains Mono */
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;
```

### 3.2 Type Scale (Fluid, Clamp-based)
| Token | Mobile (360px) | Desktop (1440px) | Font | Weight | Line Height | Letter Spacing |
|-------|----------------|------------------|------|--------|-------------|----------------|
| `display-xl` | clamp(48px, 8vw, 80px) | clamp(64px, 6vw, 96px) | Display | 700 | 1.05 | -0.02em |
| `display-lg` | clamp(36px, 6vw, 56px) | clamp(48px, 5vw, 72px) | Display | 700 | 1.1 | -0.015em |
| `display-md` | clamp(28px, 5vw, 42px) | clamp(36px, 4vw, 52px) | Display | 600 | 1.15 | -0.01em |
| `display-sm` | clamp(24px, 4vw, 32px) | clamp(28px, 3vw, 38px) | Display | 600 | 1.2 | -0.005em |
| `heading-xl` | clamp(32px, 5vw, 48px) | clamp(40px, 4vw, 56px) | Display | 600 | 1.2 | 0 |
| `heading-lg` | clamp(26px, 4vw, 36px) | clamp(32px, 3vw, 42px) | Display | 600 | 1.25 | 0 |
| `heading-md` | clamp(22px, 3vw, 28px) | clamp(24px, 2.5vw, 32px) | Display | 500 | 1.3 | 0 |
| `heading-sm` | clamp(18px, 2.5vw, 22px) | clamp(20px, 2vw, 24px) | Display | 500 | 1.35 | 0 |
| `body-lg` | 18px | 20px | Body | 400 | 1.6 | 0 |
| `body-base` | 16px | 18px | Body | 400 | 1.6 | 0 |
| `body-sm` | 14px | 15px | Body | 400 | 1.5 | 0 |
| `caption` | 12px | 13px | Body | 400 | 1.4 | 0.01em |
| `overline` | 11px | 12px | Display | 600 | 1.3 | 0.08em |
| `code-sm` | 13px | 14px | Mono | 400 | 1.5 | 0 |
| `code-base` | 14px | 15px | Mono | 400 | 1.5 | 0 |

### 3.3 Gradient Text Utility
```css
.text-gradient-brand {
  background: var(--gradient-brand-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.text-gradient-mint { /* ... */ }
.text-gradient-amber { /* ... */ }
```

---

## 4. Spacing & Layout System

### 4.1 Space Scale (4px base, exponential)
```css
--space-0: 0;
--space-1: 4px;   --space-2: 8px;   --space-3: 12px;
--space-4: 16px;  --space-5: 20px;  --space-6: 24px;
--space-7: 28px;  --space-8: 32px;  --space-9: 36px;
--space-10: 40px; --space-11: 44px; --space-12: 48px;
--space-14: 56px; --space-16: 64px; --space-20: 80px;
--space-24: 96px; --space-28: 112px; --space-32: 128px;
--space-36: 144px; --space-40: 160px; --space-48: 192px;
```

### 4.2 Container Widths
```css
--container-xs: 480px;   /* Narrow content */
--container-sm: 640px;   /* Article width */
--container-md: 768px;   /* Standard content */
--container-lg: 1024px;  /* Wide content */
--container-xl: 1280px;  /* Full layout */
--container-2xl: 1440px; /* Max width */
```

### 4.3 Grid System
- **Mobile (≤640px):** 4-column grid, 16px gutters
- **Tablet (641-1024px):** 8-column grid, 24px gutters
- **Desktop (≥1025px):** 12-column grid, 24px gutters
- **Ultra-wide (≥1440px):** 12-column grid, 32px gutters

---

## 5. Border Radius Scale
```css
--radius-none: 0;
--radius-xs: 4px;    /* Badges, pills */
--radius-sm: 6px;    /* Buttons, inputs */
--radius-md: 10px;   /* Cards, modals */
--radius-lg: 16px;   /* Feature cards, panels */
--radius-xl: 24px;   /* Hero cards, major sections */
--radius-2xl: 32px;  /* Orb, special containers */
--radius-full: 9999px; /* Pills, avatars */
```

---

## 6. Shadow & Depth System

### 6.1 Elevation Levels
| Level | Box Shadow | Use Case |
|-------|------------|----------|
| 0 | `none` | Flat elements, dividers |
| 1 | `var(--glow-subtle)` | Cards at rest |
| 2 | `var(--glow-card)` | Elevated cards, dropdowns |
| 3 | `var(--glow-card-hover)` | Hover state, modals |
| 4 | `var(--glow-violet)` | Primary CTA hover, active orb |
| 5 | `0 0 0 1px var(--surface-border), var(--glow-card-hover)` | Focus rings |

### 6.2 Ambient Depth (Global)
```css
/* Applied to body::before - fixed radial gradients for atmosphere */
--ambient-glow-1: radial-gradient(ellipse 800px 400px at 10% 10%, rgba(91,71,245,0.06) 0%, transparent 70%);
--ambient-glow-2: radial-gradient(ellipse 600px 300px at 90% 90%, rgba(45,212,167,0.04) 0%, transparent 70%);
--ambient-glow-3: radial-gradient(ellipse 400px 200px at 50% 50%, rgba(249,115,22,0.03) 0%, transparent 70%);
```

---

## 7. Motion & Animation Principles

### 7.1 Core Principles
| Principle | Rule |
|-----------|------|
| **Respect prefers-reduced-motion** | All animations → 0.01ms if user prefers reduced motion |
| **GPU-first** | Only animate `transform`, `opacity`, `filter` |
| **Stagger by default** | Multi-element reveals: 60ms stagger |
| **Meaningful motion** | Every animation communicates state change |
| **Spring for life** | Use spring easing for organic feel (enter/exit) |
| **Linear for mechanical** | Use linear for infinite loops (orb, marquee) |

### 7.2 Easing Curves
```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1);        /* Standard exit */
--ease-in: cubic-bezier(0.7, 0, 0.84, 0);         /* Standard enter */
--ease-in-out: cubic-bezier(0.87, 0, 0.13, 1);    /* Smooth transitions */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* Bouncy, organic */
--ease-spring-gentle: cubic-bezier(0.25, 1.2, 0.5, 1); /* Subtle bounce */
--ease-expo: cubic-bezier(0.87, 0, 0.13, 1);      /* Fast, decisive */
```

### 7.3 Duration Tokens
```css
--duration-instant: 80ms;
--duration-fast: 120ms;
--duration-base: 200ms;
--duration-slow: 320ms;
--duration-slower: 480ms;
--duration-page: 600ms;      /* Page transitions */
--duration-orb: 4000ms;      /* Orb breathing loop */
--duration-marquee: 30000ms; /* Integration marquee loop */
```

---

## 8. Component State Specifications

### 8.1 Interactive States (All Components)
| State | Visual Change | Duration |
|-------|---------------|----------|
| **Default** | Base styles | — |
| **Hover** | Border color → accent, lift -2px, glow | 160ms |
| **Active/Pressed** | Scale 0.98, border darker | 80ms |
| **Focus-visible** | 2px accent ring, offset 2px | 120ms |
| **Disabled** | Opacity 0.4, cursor not-allowed | — |
| **Loading** | Spinner replaces content, shimmer bg | — |

### 8.2 Button Variants
| Variant | Background | Border | Text | Hover | Use Case |
|---------|------------|--------|------|-------|----------|
| **Primary** | `brand-primary` gradient | None | White | Glow + lift | Main CTAs |
| **Secondary** | Transparent | 1px `border-strong` | Primary | Bg `surface-elevated` | Secondary actions |
| **Ghost** | Transparent | None | Primary | Bg `surface-elevated` | Tertiary, subtle |
| **Destructive** | Transparent | 1px `status-error` | Error | Bg `error/10%` | Delete, cancel |
| **Outline** | Transparent | 1px `border` | Primary | Bg `surface-card` | Forms, filters |

---

## 9. Z-Index Scale
```css
--z-base: 0;
--z-dropdown: 100;
--z-sticky: 200;
--z-modal-backdrop: 300;
--z-modal: 400;
--z-toast: 500;
--z-tooltip: 600;
--z-nav: 700;
--z-cursor: 800;      /* Custom cursor */
--z-debug: 9999;      /* Dev tools only */
```

---

## 10. Breakpoint Tokens
```css
--bp-xs: 360px;   /* Mobile min */
--bp-sm: 640px;   /* Mobile max / Tablet min */
--bp-md: 768px;   /* Tablet */
--bp-lg: 1024px;  /* Desktop min */
--bp-xl: 1280px;  /* Desktop standard */
--bp-2xl: 1440px; /* Desktop max */
--bp-3xl: 1920px; /* Ultra-wide */
```

---

## 11. Icon System
- **Library:** `lucide-react` (primary) + custom SVG for brand-specific
- **Sizes:** 16, 20, 24, 28, 32, 40, 48, 64px
- **Stroke Width:** 2px (1.5px for 16px, 2.5px for 48px+)
- **Style:** Outline, rounded caps, 2px radius joins

---

## 12. Image & Media Standards

### 12.1 Formats
| Type | Format | Fallback |
|------|--------|----------|
| Photos | AVIF → WebP → JPG | `<picture>` with sources |
| Illustrations | SVG (optimized) | PNG |
| Icons | SVG (inline) | — |
| Og Images | WebP (1200x630) | JPG |

### 12.2 Responsive Images
```tsx
// All images use Next.js Image with:
// - sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
// - priority: true for above-fold
// - placeholder: "blur" with tiny base64
```

---

## 13. Accessibility (WCAG 2.1 AA)

### 13.1 Contrast Requirements
| Element | Minimum Ratio | Target |
|---------|---------------|--------|
| Body text | 4.5:1 | 7:1 |
| Large text (18px+) | 3:1 | 4.5:1 |
| UI components | 3:1 | 4.5:1 |
| Focus indicators | 3:1 | 4.5:1 |

### 13.2 Mandatory Patterns
- All interactive elements: `focus-visible` ring
- All images: descriptive `alt` (empty for decorative)
- All forms: `label` + `aria-describedby` for errors
- Color never sole indicator: icon + text + color
- Skip link: first focusable element
- Live regions for dynamic content (demo transcript, toasts)

---

## 14. Performance Budgets

| Metric | Target | Enforcement |
|--------|--------|-------------|
| LCP | ≤ 2.0s (4G) | `lighthouse-ci` in CI |
| FID / INP | ≤ 100ms | Real user monitoring |
| CLS | ≤ 0.05 | `web-vitals` tracking |
| Total JS | ≤ 150KB gzipped | `next-bundle-analyzer` |
| Total CSS | ≤ 30KB gzipped | Build check |
| Fonts | ≤ 100KB total | Subset latin + devanagari |
| Hero image | ≤ 80KB | WebP + srcset |
| Time to Interactive | ≤ 2.5s | Lighthouse |

---

## 15. Dark Mode Implementation

### 15.1 Strategy: Class-based on `<html>`
```tsx
// ThemeProvider sets class on <html>:
// - .theme-dark (default)
// - .theme-light
// - .theme-system (follows OS)
```

### 15.2 Toggle Priority
1. User preference (localStorage)
2. System preference (media query)
3. Default: Dark

### 15.3 Transition
```css
* {
  transition: background-color var(--transition-base),
              border-color var(--transition-base),
              color var(--transition-base);
}
html.theme-transition * {
  transition: none !important; /* Prevent flash during toggle */
}
```

---

## 16. Content & Copy Guidelines

### 16.1 Voice & Tone
| Context | Tone |
|---------|------|
| Hero / Marketing | Confident, visionary, Hindi-English bilingual |
| Technical / Docs | Precise, scannable, code-first |
| Case Studies | Story-driven, metric-led, honest |
| Error / Empty | Helpful, human, actionable |
| Legal / Compliance | Clear, no jargon, bilingual |

### 16.2 Bilingual Rules
- Hindi in **Devanagari** (not Hinglish romanized)
- English first, Hindi second (or side-by-side)
- Language toggle persists in localStorage
- All user-facing copy in CMS (not hardcoded)

---

## 17. Design Tokens Export (for Figma/Code Sync)

```json
{
  "colors": { /* all --color-* tokens */ },
  "gradients": { /* all --gradient-* tokens */ },
  "spacing": { /* all --space-* tokens */ },
  "typography": { /* all type scale tokens */ },
  "radius": { /* all --radius-* tokens */ },
  "shadows": { /* all --glow-* tokens */ },
  "transitions": { /* all --duration-*, --ease-* tokens */ },
  "breakpoints": { /* all --bp-* tokens */ },
  "zIndex": { /* all --z-* tokens */ }
}
```

> **Sync Tool:** Use `style-dictionary` or `token-studio` to export to Figma, iOS, Android, Web simultaneously.

---

*End of Design System. All component specs in `02-COMPONENT_INVENTORY.md`. All page wireframes in `03-WIREFRAMES.md`.*