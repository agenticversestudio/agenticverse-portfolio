# DESIGN SYSTEM — AgenticVerse (Premium Dark Editorial)

**Version:** 2.0
**Created:** 2026-06-14
**Status:** ✅ Active — replaces old indigo/cyan system
**Direction:** Premium Dark Editorial — warm black, single orange accent, disciplined restraint

> **Core rule of this system:** Orange (`#FF6D29`) is a scalpel, not a paintbrush.
> It appears in exactly two places — ONE highlighted word per large headline, and
> interactive controls (CTAs, links on hover). Everything else is bone-white on warm black.
> The restraint IS the premium feel. Do not scatter the accent.

---

## 1. COLOR SYSTEM

### Core palette (6 named values)

| Name | Hex | Role |
|------|-----|------|
| **Warm Black** | `#161316` | Page background — warm dark, never pure `#000` |
| **Raised** | `#1F1B1F` | Card / surface background (one step up from bg) |
| **Signal Orange** | `#FF6D29` | THE accent — highlight word, CTAs, active states |
| **Bone** | `#ECE6DC` | Primary text, headings on dark |
| **Ash** | `#A39D94` | Secondary / muted text, captions |
| **Hairline** | `#3A343A` | Borders, dividers, subtle separators |

### Extended (derived for states & depth)

| Name | Value | Role |
|------|-------|------|
| Surface Deep | `#121012` | Darkest surface (footer, insets) |
| Surface High | `#272229` | Hover state for raised cards |
| Orange Hover | `#E85D1C` | CTA hover (orange darkened ~10%) |
| Orange Soft | `rgba(255, 109, 41, 0.12)` | Orange tint backgrounds, badges |
| Orange Border | `rgba(255, 109, 41, 0.32)` | Orange-tinted borders on badges |
| Bone Dim | `rgba(236, 230, 220, 0.7)` | Body text slightly recessed |
| Border Subtle | `rgba(236, 230, 220, 0.08)` | Faintest dividers |
| Border Default | `rgba(236, 230, 220, 0.12)` | Standard card borders |

### Usage rules

- **Background** is always `#161316`. No light mode. No pure black.
- **Orange** never used for large fills or body text — only: one headline word, button backgrounds, link hover, small badges, active indicators.
- **Text hierarchy:** Bone for headings/important → Ash for secondary → Bone Dim for long body.
- **Borders** are almost invisible by default (`0.08`–`0.12` bone). Hairline `#3A343A` for slightly stronger dividers.

---

## 2. TYPOGRAPHY

### Font families

| Role | Font | Source |
|------|------|--------|
| Display / Headings | **Outfit** | Google Fonts |
| Body / UI | **Inter** | Google Fonts |
| Mono / Data / Labels | **JetBrains Mono** | Google Fonts |

```
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
```

### Type scale (exact)

| Token | Size (clamp, mobile → desktop) | Weight | Line-height | Letter-spacing | Font |
|-------|-------------------------------|--------|-------------|----------------|------|
| `display` | `clamp(2.75rem, 8vw, 5.5rem)` | 900 | 1.02 | -0.03em | Outfit |
| `h1` | `clamp(2.25rem, 6vw, 4rem)` | 800 | 1.08 | -0.025em | Outfit |
| `h2` | `clamp(1.875rem, 4.5vw, 3rem)` | 800 | 1.12 | -0.02em | Outfit |
| `h3` | `clamp(1.375rem, 3vw, 1.75rem)` | 700 | 1.2 | -0.015em | Outfit |
| `h4` | `clamp(1.125rem, 2.5vw, 1.375rem)` | 700 | 1.3 | -0.01em | Outfit |
| `body-lg` | `clamp(1.125rem, 2.5vw, 1.25rem)` | 400 | 1.65 | 0 | Inter |
| `body` | `clamp(1rem, 2vw, 1.0625rem)` | 400 | 1.7 | 0 | Inter |
| `body-sm` | `0.9375rem` | 400 | 1.6 | 0 | Inter |
| `eyebrow` | `0.8125rem` | 500 | 1.2 | 0.14em (UPPERCASE) | JetBrains Mono |
| `label` | `0.75rem` | 500 | 1.2 | 0.1em (UPPERCASE) | JetBrains Mono |
| `data` | `clamp(2rem, 5vw, 3.25rem)` | 800 | 1 | -0.02em | Outfit |

### Typography rules

- **Headlines are editorial and tight.** Negative letter-spacing on all display/heading sizes — this is what makes it read "premium magazine" not "default Bootstrap."
- **Eyebrows use mono.** Small uppercase JetBrains Mono labels above headings — technical, intentional, encodes section identity.
- **The signature move:** every large headline has exactly ONE word wrapped in `.accent` (orange). Choose the word that carries the meaning.
- **Body never goes below `0.9375rem`.** Readability floor.

```css
/* The signature highlight */
.accent {
  color: var(--c-orange);
}
/* Headline example: "We build agents that never <span class='accent'>sleep</span>" */
```

---

## 3. ANIMATIONS (Framer Motion)

> Philosophy: calm and deliberate. Entrance reveals on scroll, quiet hover feedback.
> NO parallax, NO heavy motion, NO scattered effects. Premium = restraint.

### Entrance reveal (scroll-triggered) — the primary pattern

```jsx
// Standard section reveal — use useInView, fire once
const ref = useRef(null);
const inView = useInView(ref, { once: true, margin: '-80px' });

<motion.div
  initial={{ opacity: 0, y: 24 }}
  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
/>
```

### Exact motion tokens

| Token | Value | Use |
|-------|-------|-----|
| Entrance duration | `0.6s` | Section/element reveals |
| Entrance offset | `y: 24` (headings), `y: 28` (cards) | Distance traveled on reveal |
| Easing (signature) | `cubic-bezier(0.22, 1, 0.36, 1)` | Custom "ease-out-expo" — smooth, premium settle |
| Stagger step | `0.08s`–`0.1s` per item | Sequential card/list reveals |
| Hero load delays | `0.1s` → `0.2s` → `0.3s` → `0.5s` | Cascade for hero eyebrow→head→sub→cta→trust |
| Hover scale | `1.02` | Card hover lift (max — never more) |
| Hover duration | `0.25s ease` | Card/button hover feedback |
| inView margin | `-80px` | Trigger reveal slightly before fully in view |
| inView once | `true` | Never re-animate on scroll back |

### Stagger pattern (cards/lists)

```jsx
{items.map((item, i) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 28 }}
    animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
    transition={{ duration: 0.55, delay: 0.15 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
  />
))}
```

### Hover micro-interaction (cards)

```css
.card {
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
}
.card:hover {
  transform: translateY(-2px) scale(1.02);
  border-color: var(--c-orange-border);
  background: var(--c-surface-high);
}
```

### Tab switcher (if used) — shared layout animation

```jsx
{active === key && (
  <motion.span layoutId="tab-underline" className={styles.underline} />
)}
// Underline slides between tabs via layoutId — single source, smooth morph
```

### Accessibility

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; }
  /* Framer Motion: respect via useReducedMotion() hook, render final state directly */
}
```

---

## 4. EFFECTS / THEME

### Surfaces & glass

> This system favors **solid raised surfaces** over heavy glassmorphism — cleaner, more
> editorial. Use a subtle glass only on floating/overlay elements (sticky nav, hero card).

```css
/* Standard card — solid, editorial */
.surface {
  background: var(--c-raised);
  border: 1px solid var(--c-border);
  border-radius: var(--radius-lg);
}

/* Subtle glass — ONLY for sticky nav / floating hero card */
.glass {
  background: rgba(31, 27, 31, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--c-border);
}
```

### Ambient glow (global background layer)

> A single fixed, pointer-events-none layer behind all content (`body::before`). Pure CSS,
> static (no animation). Ambient depth only — never applied to UI elements or text surfaces.
> Purple is permitted **here alone**, at near-invisible alpha, for cool/warm balance — it is
> NOT a UI color and must never appear on components.

| Value | Role |
|-------|------|
| `rgba(255, 109, 41, 0.06)` | Warm orange glow — top-left |
| `rgba(186, 85, 211, 0.05)` | Faint purple glow — bottom-right (ambient only) |
| layer `opacity` | `0.5` · `z-index: -1` · `position: fixed` |

```css
body::before {
  content: ''; position: fixed; inset: 0; z-index: -1;
  pointer-events: none; opacity: 0.5;
  background:
    radial-gradient(55% 45% at 12% 6%, rgba(255, 109, 41, 0.06) 0%, transparent 60%),
    radial-gradient(50% 45% at 88% 94%, rgba(186, 85, 211, 0.05) 0%, transparent 62%);
}
```

### Shadows

| Token | Value | Use |
|-------|-------|-----|
| `--shadow-card` | `0 4px 24px rgba(0, 0, 0, 0.35)` | Resting card |
| `--shadow-card-hover` | `0 12px 48px rgba(0, 0, 0, 0.45)` | Hovered card |
| `--shadow-orange` | `0 8px 32px rgba(255, 109, 41, 0.22)` | CTA button glow (use sparingly) |

### Border radius

| Token | Value | Use |
|-------|-------|-----|
| `--radius-sm` | `8px` | Badges, small chips, inputs |
| `--radius-md` | `12px` | Buttons, mid elements |
| `--radius-lg` | `16px` | Cards |
| `--radius-xl` | `24px` | Large feature panels, hero card |
| `--radius-pill` | `9999px` | Pill CTAs (primary buttons) |

### Spacing scale

| Token | Value |
|-------|-------|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `20px` |
| `--space-6` | `24px` |
| `--space-8` | `32px` |
| `--space-10` | `40px` |
| `--space-12` | `48px` |
| `--space-16` | `64px` |
| `--space-20` | `80px` |
| `--space-24` | `96px` |
| `--space-32` | `128px` |

**Section rhythm:** `padding: var(--space-32) 0` desktop → `var(--space-20) 0` mobile. Generous breathing room is core to the premium feel (PDF spec: 80–120px desktop, 48–64px mobile).

**Card padding:** `var(--space-8)` (32px) standard → `var(--space-12)` (48px) for feature cards.

---

## 5. RESPONSIVE

### Breakpoints (mobile-first)

| Name | Width | Target |
|------|-------|--------|
| Base | `< 480px` | Small phones (design starts here) |
| `sm` | `≥ 480px` | Large phones |
| `md` | `≥ 768px` | Tablets |
| `lg` | `≥ 1024px` | Small laptops |
| `xl` | `≥ 1440px` | Desktop |

### Mobile-first rules

- **Build base styles for mobile**, then enhance upward with `min-width` queries.
- Multi-column grids collapse to single column below `1024px`.
- On mobile, hero visual stacks ABOVE text (`order: -1`) or below — test both.
- Section padding shrinks: `--space-32` (desktop) → `--space-20` (≤768px).
- CTAs go full-width below `480px`.
- Container padding: `clamp(1rem, 5vw, 2.5rem)`.

```css
/* Mobile-first example */
.grid { display: grid; grid-template-columns: 1fr; gap: var(--space-12); }
@media (min-width: 1024px) {
  .grid { grid-template-columns: 55fr 45fr; gap: var(--space-16); }
}
```

### Quality floor (non-negotiable)

- Responsive to 360px wide without horizontal scroll
- Visible keyboard focus on all interactive elements (orange focus ring)
- `prefers-reduced-motion` respected
- Tap targets ≥ 44px on mobile

```css
:focus-visible {
  outline: 2px solid var(--c-orange);
  outline-offset: 2px;
}
```

---

## 6. CSS VARIABLES — COPY-PASTE READY

Drop this into `globals.css` `:root`. This is the single source of truth.

```css
:root {
  /* ===== COLOR — CORE ===== */
  --c-bg: #161316;            /* Warm Black — page bg */
  --c-raised: #1F1B1F;        /* card surface */
  --c-surface-deep: #121012;  /* darkest surface */
  --c-surface-high: #272229;  /* card hover */
  --c-orange: #FF6D29;        /* THE accent */
  --c-orange-hover: #E85D1C;  /* CTA hover */
  --c-bone: #ECE6DC;          /* primary text */
  --c-ash: #A39D94;           /* secondary text */
  --c-hairline: #3A343A;      /* dividers */

  /* ===== COLOR — DERIVED ===== */
  --c-orange-soft: rgba(255, 109, 41, 0.12);
  --c-orange-border: rgba(255, 109, 41, 0.32);
  --c-bone-dim: rgba(236, 230, 220, 0.7);
  --c-border-subtle: rgba(236, 230, 220, 0.08);
  --c-border: rgba(236, 230, 220, 0.12);

  /* ===== TYPOGRAPHY ===== */
  --font-display: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  --text-display: clamp(2.75rem, 8vw, 5.5rem);
  --text-h1: clamp(2.25rem, 6vw, 4rem);
  --text-h2: clamp(1.875rem, 4.5vw, 3rem);
  --text-h3: clamp(1.375rem, 3vw, 1.75rem);
  --text-h4: clamp(1.125rem, 2.5vw, 1.375rem);
  --text-body-lg: clamp(1.125rem, 2.5vw, 1.25rem);
  --text-body: clamp(1rem, 2vw, 1.0625rem);
  --text-body-sm: 0.9375rem;
  --text-eyebrow: 0.8125rem;
  --text-label: 0.75rem;
  --text-data: clamp(2rem, 5vw, 3.25rem);

  /* ===== SPACING ===== */
  --space-1: 4px;   --space-2: 8px;   --space-3: 12px;
  --space-4: 16px;  --space-5: 20px;  --space-6: 24px;
  --space-8: 32px;  --space-10: 40px; --space-12: 48px;
  --space-16: 64px; --space-20: 80px; --space-24: 96px;
  --space-32: 128px;

  /* ===== RADIUS ===== */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-pill: 9999px;

  /* ===== SHADOWS ===== */
  --shadow-card: 0 4px 24px rgba(0, 0, 0, 0.35);
  --shadow-card-hover: 0 12px 48px rgba(0, 0, 0, 0.45);
  --shadow-orange: 0 8px 32px rgba(255, 109, 41, 0.22);

  /* ===== MOTION ===== */
  --ease-out-expo: cubic-bezier(0.22, 1, 0.36, 1);
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;

  /* ===== LAYOUT ===== */
  --container-max: 1200px;
  --container-padding: clamp(1rem, 5vw, 2.5rem);
}

/* ===== BASE ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html { color-scheme: dark; scroll-behavior: smooth; }

body {
  background: var(--c-bg);
  color: var(--c-bone);
  font-family: var(--font-body);
  font-size: var(--text-body);
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow-x: hidden;
}

h1, h2, h3, h4 { font-family: var(--font-display); color: var(--c-bone); }
p { color: var(--c-bone-dim); }
a { color: inherit; text-decoration: none; transition: color var(--transition-fast); }
a:hover { color: var(--c-orange); }
code, pre { font-family: var(--font-mono); }

/* ===== SIGNATURE: orange highlight word ===== */
.accent { color: var(--c-orange); }

/* ===== EYEBROW (mono label above headings) ===== */
.eyebrow {
  font-family: var(--font-mono);
  font-size: var(--text-eyebrow);
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--c-orange);
}

/* ===== PRIMARY CTA ===== */
.btn-primary {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 15px var(--space-8);
  background: var(--c-orange);
  color: #fff;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--text-body);
  border-radius: var(--radius-pill);
  transition: background var(--transition-fast), transform var(--transition-fast);
  cursor: pointer;
}
.btn-primary:hover { background: var(--c-orange-hover); transform: translateY(-1px); color: #fff; }

/* ===== SECONDARY CTA ===== */
.btn-secondary {
  display: inline-flex; align-items: center; justify-content: center;
  padding: 14px var(--space-8);
  background: transparent;
  color: var(--c-bone);
  font-family: var(--font-display);
  font-weight: 600;
  border: 1px solid var(--c-border);
  border-radius: var(--radius-pill);
  transition: border-color var(--transition-fast), background var(--transition-fast);
  cursor: pointer;
}
.btn-secondary:hover { border-color: var(--c-orange-border); background: var(--c-orange-soft); }

/* ===== LAYOUT UTILITIES ===== */
.container { width: 100%; max-width: var(--container-max); margin: 0 auto; padding: 0 var(--container-padding); }
.section { padding: var(--space-32) 0; }
@media (max-width: 768px) { .section { padding: var(--space-20) 0; } }

/* ===== FOCUS ===== */
:focus-visible { outline: 2px solid var(--c-orange); outline-offset: 2px; }

/* ===== REDUCED MOTION ===== */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
  html { scroll-behavior: auto; }
}
```

---

## 7. EXTRACTION SOURCE — Confirm

This design system was built from:

| Source | What was taken |
|--------|----------------|
| Purchased PDF — "Prompt Master / Premium Dark Editorial" style | The 3 brand colors (`#161316`, `#FF6D29`, `#ECE6DC`), the "one orange highlight word per headline" signature, generous spacing spec (80–120px), restraint philosophy, hover scale 1.02, subtle fade-on-scroll |
| Old `globals.css` (replaced) | Spacing scale structure, clamp-based fluid type approach, CSS-variable architecture — **values updated, structure reused** |
| `frontend-design` skill | Editorial restraint, mono eyebrows, single-accent discipline, type as personality |

**What changed from the OLD system (v1 → v2):**

| Element | OLD (rejected) | NEW (this system) |
|---------|---------------|-------------------|
| Background | `#0A0A0F` cool black | `#161316` warm black |
| Accent | indigo→cyan gradient (`#6366F1`/`#22D3EE`) | single orange `#FF6D29` |
| Text | `#F8FAFC` cool white | `#ECE6DC` warm bone |
| Accent strategy | gradient everywhere | one word per headline + CTAs only |
| Glass | heavy `blur(12px)` cards | solid editorial surfaces, glass only on overlays |
| Feel | techy SaaS gradient | premium editorial restraint |

---

## 8. SECTION-BY-SECTION APPLICATION NOTES

When rebuilding each section, apply:

- **Hero** — display type, ONE orange word, mono eyebrow, two CTAs (orange pill + outline). Generous top space. Optional raised glass card on right.
- **Stats** — `--text-data` numbers in bone (NOT orange — keep them clean), mono labels. Orange only if one stat is "the" headline number.
- **Services/Work cards** — solid `--c-raised` surfaces, hover scale 1.02 + orange border, stagger reveal.
- **Pricing/feature card** (if added) — the ONE place orange can be a bigger presence: orange border, orange CTA, orange tag.
- **CTA section** — big display headline with orange word, single orange pill button.
- **Footer** — `--c-surface-deep`, ash text, hairline top border.

---

*This is the single source of truth for AgenticVerse frontend v2.*
*Old indigo/cyan system is retired. Every color and type value derives from this file.*
*Update this file when the system evolves — never hardcode values in components.*
