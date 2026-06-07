# Agentic Verse — Design System

> Extracted from Stitch project `9001555323055148015` — "Agentic Verse - Homepage (Desktop)"  
> Source file: `stitch-exports/homepage-desktop.html`  
> Date: June 2026

---

## Headline / Tagline

**Stitch title:** "Agentic Verse | Intelligence Accelerated"

---

## Color Tokens (Stitch Material You System)

### Core Brand (use these in code)
| Token | Value | Usage |
|-------|-------|-------|
| `background` | `#0A0A0F` | Page background |
| `surface` | `#12121A` | Card surface |
| `surface-dim` | `#101415` | Darkest surface |
| `primary` | `#c0c1ff` | Primary brand (light indigo) |
| `primary-container` | `#8083ff` | Primary container/button |
| `on-primary` | `#1000a9` | Text on primary |
| `secondary` | `#5de6ff` | Secondary brand (cyan) |
| `secondary-container` | `#00cbe6` | Secondary container |
| `on-background` | `#e0e3e5` | Body text |
| `on-surface` | `#e0e3e5` | Surface text |
| `on-surface-variant` | `#c7c4d7` | Secondary text |
| `outline` | `#908fa0` | Borders |
| `outline-variant` | `#464554` | Subtle borders |

### Surface Containers (dark to light)
| Token | Value |
|-------|-------|
| `surface-container-lowest` | `#0b0f10` |
| `surface-container-low` | `#191c1e` |
| `surface-container` | `#1d2022` |
| `surface-container-high` | `#272a2c` |
| `surface-container-highest` | `#323537` |
| `surface-bright` | `#363a3b` |
| `surface-variant` | `#323537` |

### Gradient (brand gradient from Stitch)
```
linear-gradient(135deg, #c0c1ff 0%, #2fd9f4 100%)
```
*(Stitch uses lighter indigo `#c0c1ff` + cyan `#2fd9f4` for gradient text — dark-mode optimized)*

---

## Typography Tokens

### Font Families
| Role | Font |
|------|------|
| Display / Headlines | `Outfit` |
| Body text | `Inter` |
| Code / Mono | `JetBrains Mono` |

### Font Scale (Stitch)
| Token | Size | Line Height | Weight | Letter Spacing |
|-------|------|-------------|--------|----------------|
| `display-lg` | 64px | 1.1 | 700 | -0.02em |
| `headline-lg` | 48px | 1.2 | 700 | -0.01em |
| `headline-lg-mobile` | 32px | 1.2 | 700 | — |
| `headline-md` | 32px | 1.3 | 600 | — |
| `headline-sm` | 24px | 1.4 | 600 | — |
| `body-lg` | 18px | 1.6 | 400 | — |
| `body-md` | 16px | 1.6 | 400 | — |
| `body-sm` | 14px | 1.5 | 400 | — |
| `label-md` | 14px | 1.2 | 600 | 0.05em |
| `code-md` | 14px | 1.5 | 400 | — |

---

## Spacing Tokens

| Token | Value |
|-------|-------|
| `xs` | 4px |
| `base` | 8px |
| `sm` | 12px |
| `md` | 24px |
| `lg` | 48px |
| `xl` | 80px |
| `gutter` | 24px |
| `margin-desktop` | 64px |
| `margin-mobile` | 16px |

---

## Border Radius Tokens

| Token | Value |
|-------|-------|
| `DEFAULT` | 2px |
| `lg` | 4px |
| `xl` | 8px |
| `full` | 12px |

---

## Effects (from Stitch CSS)

### Glass Card
```css
.glass-card {
  background: rgba(18, 18, 26, 0.6);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}
.glass-card:hover {
  border-color: rgba(192, 193, 255, 0.4);
  box-shadow: 0 0 20px rgba(192, 193, 255, 0.1);
}
```

### Hero Mesh Background
```css
background-image:
  radial-gradient(at 0% 0%, rgba(99, 102, 241, 0.15) 0px, transparent 50%),
  radial-gradient(at 100% 100%, rgba(34, 211, 238, 0.1) 0px, transparent 50%);
```

### Pulse Glow Animation
```css
@keyframes pulse {
  0%, 100% { opacity: 0.3; }
  50%       { opacity: 0.6; }
}
```

---

## Notes

- Stitch gradient text uses `#c0c1ff → #2fd9f4` (lighter shades for dark bg readability)
- Brand guidelines use `#6366F1 → #22D3EE` — use Stitch values for on-dark contexts
- Glass card `background: rgba(18, 18, 26, 0.6)` matches `surface` color at 60% opacity
- All border radius values from Stitch are conservative (2-12px) — consistent with brand `--radius-sm: 8px` minimum
