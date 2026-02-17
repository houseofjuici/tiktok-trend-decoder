# Design System — Pulse App (TikTok Trend Decoder)

> "Quiet Confidence: Premium doesn't shout — it whispers"
> "Simplicity is the absence of complexity, not the absence of value"

**Version:** 2.0.0 (Phase 2 + Phase 3 Complete)  
**Last Updated:** February 16, 2026  
**Status:** Production Ready

---

## Philosophy (Jobs/Ive Principles)

1. **Make It Inevitable** — Every element must feel like the only logical choice
2. **Be Quiet** — Reduce color palette, remove emojis, let whitespace be the primary design element
3. **Be Confident** — Use larger, bolder typography. Make metrics the hero, not labels
4. **Be Effortless** — Reduce clicks/taps to insight. Smart defaults that don't require configuration

---

## Typography System

### Font Families

```css
--font-display: 'Inter', system-ui, -apple-system, sans-serif;
--font-body: 'Inter', system-ui, -apple-system, sans-serif;
--font-mono: 'IBM Plex Mono', 'SF Mono', Monaco, monospace;
```

**Primary Font:** Inter  
- Designed specifically for UI
- Excellent readability at all sizes
- Premium feel without being decorative

### Type Scale (Apple-Inspired)

| Size | Value | Usage | Weight | Tracking | Line Height |
|------|-------|-------|--------|----------|-------------|
| display | 48px | Hero titles | 700 | -0.5% | 1.1 |
| hero | 32px | Page headers | 600 | -1% | 1.2 |
| title | 24px | Card titles | 600 | -0.5% | 1.3 |
| body | 16px | Primary text | 400 | 0% | 1.5 |
| body-sm | 14px | Secondary text | 400 | 0% | 1.5 |
| caption | 12px | Meta, labels | 500 | +1% | 1.4 |
| metric | 40px | Number display | 700 | -2% | 1.1 |

**Tailwind Classes:**
```css
text-display: font-size: 48px; font-weight: 700; letter-spacing: -0.5%;
text-hero: font-size: 32px; font-weight: 600; letter-spacing: -1%;
text-title: font-size: 24px; font-weight: 600; letter-spacing: -0.5%;
text-metric: font-size: 40px; font-weight: 700; letter-spacing: -2%; font-variant-numeric: tabular-nums;
```

---

## Color Palette

### Light Mode

| Token | Hex | Usage |
|-------|-----|-------|
| white | `#FFFFFF` | Primary background |
| surface | `#FAFAFA` | Secondary background (cards, modals) |
| canvas | `#F5F5F7` | Tertiary background (sections) |
| border | `#E5E5E7` | Dividers, borders |
| text | `#1D1D1F` | Primary text |
| text-sec | `#86868B` | Secondary text |
| text-tert | `#A1A1A6` | Tertiary text |
| accent | `#0071E3` | Primary actions, links |
| accent-hover | `#0077ED` | Hover states |
| accent-press | `#005BB5` | Active/pressed |

### Dark Mode (True Black / OLED-Optimized)

| Token | Hex | Usage |
|-------|-----|-------|
| black | `#000000` | Primary background (true black) |
| surface | `#1C1C1E` | Elevated surfaces |
| canvas | `#2C2C2E` | Card backgrounds |
| border | `#38383A` | Dividers, borders |
| text | `#F5F5F7` | Primary text (not pure white) |
| text-sec | `#86868B` | Secondary text |
| text-tert | `#636366` | Tertiary text |
| accent | `#0A84FF` | Primary actions (brighter for dark mode) |

### Semantic Colors

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| success | `#34C759` | `#32D74B` | Success states |
| warning | `#FF9F0A` | `#FFD60A` | Warnings, early indicators |
| danger | `#FF3B30` | `#FF453A` | Errors, destructive |
| info | `#5AC8FA` | `#64D2FF` | Information |

---

## Spacing System (8px Base)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight spacing, icon gaps |
| sm | 8px | Internal padding |
| md | 16px | Component spacing |
| lg | 24px | Section spacing, card padding |
| xl | 48px | Page margins |
| 2xl | 96px | Hero sections |

---

## Icon System

### Icon Library
**Primary:** Lucide React (SF Symbols style)

### Icon Sizes

| Token | Value | Stroke | Usage |
|-------|-------|--------|-------|
| sm | 16px | 1.5px | Inline with text |
| md | 20px | 1.5px | Button icons |
| lg | 24px | 1.5px | Navigation, card icons |
| xl | 32px | 2px | Hero emphasis |

### Icon Replacements (Jobs Filter Applied)

| Old (Emoji) | New (Lucide) | Size |
|-------------|--------------|------|
| 📈 | TrendingUp | lg |
| 🔍 | Search | lg |
| 🎵 | Music | lg |
| #️⃣ | Hash | lg |
| 🎯 | Target | lg |
| 🚨 | AlertTriangle | lg |
| ⚙️ | Settings | lg |
| 🔄 | RefreshCw | lg |
| 📥 | Download | lg |
| ⌨️ | Keyboard | lg |
| 🏠 | Home | lg |
| × | X | lg |

### Icon Animation
```css
.icon-hover {
  transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
}
.icon-hover:hover {
  transform: scale(1.05);
}
```

---

## Motion System (Apple-Standard)

### Timing Scale

| Token | Duration | Easing | Usage |
|-------|----------|--------|-------|
| instant | 100ms | ease-out | Hover, button press |
| quick | 200ms | iOS spring | Tooltips, dropdowns |
| base | 300ms | iOS spring | Modals, transitions |
| slow | 500ms | iOS spring | Complex animations |

### Easing Curves

```css
--ease-ios: cubic-bezier(0.25, 0.1, 0.25, 1);
--ease-entrance: cubic-bezier(0.16, 1, 0.3, 1);
--ease-exit: cubic-bezier(0.4, 0, 1, 1);
```

### Key Animations

```css
/* Hover - Quiet lift, no shadow */
.hover-lift {
  transition: transform 200ms var(--ease-ios), border-color 200ms ease;
}
.hover-lift:hover {
  transform: translateY(-2px);
}

/* Button press - Subtle scale */
.button-press:active {
  transform: scale(0.98);
}

/* Modal - Fade + subtle scale */
.modal-enter {
  animation: modalFadeIn 300ms var(--ease-entrance);
}
@keyframes modalFadeIn {
  from {
    opacity: 0;
    transform: scale(0.98);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Toast - Slide from right */
.toast-enter {
  animation: toastSlideIn 200ms var(--ease-entrance);
}
@keyframes toastSlideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Stagger loading for cards */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.stagger-1 { animation: fadeInUp 300ms var(--ease-entrance) 50ms backwards; }
.stagger-2 { animation: fadeInUp 300ms var(--ease-entrance) 100ms backwards; }
.stagger-3 { animation: fadeInUp 300ms var(--ease-entrance) 150ms backwards; }
```

---

## Component Specifications

### Buttons

#### Primary (CTA)
```css
background: var(--accent);
color: white;
height: 48px;
padding: 0 24px;
border-radius: 12px;
font-weight: 600;
font-size: 16px;
transition: all 100ms ease-out;
```
**Hover:** background lighten 5%  
**Press:** scale(0.98), background darken 5%

#### Secondary
```css
background: var(--surface);
color: var(--text);
border: 1px solid var(--border);
height: 44px;
padding: 0 20px;
border-radius: 12px;
font-weight: 500;
```

#### Tertiary
```css
background: transparent;
color: var(--text-sec);
height: 44px;
padding: 0 16px;
border-radius: 12px;
```
**Hover:** background: var(--canvas)

### Cards

#### Default Card
```css
background: var(--white);
border: 1px solid var(--border);
border-radius: 16px;
padding: 24px;
box-shadow: none;
```
**Hover:** border-darken, translateY(-2px), no shadow

#### Stats Card
```css
background: transparent; /* No card container */
display: inline-flex;
align-items: center;
gap: 8px;
```

### Modals

#### Desktop Modal
```css
backdrop: blur(20px) + brightness(0.3);
modal: max-width: 600px;
border-radius: 16px;
no border radius on top (full bleed);
```

#### Mobile Bottom Sheet
```css
position: fixed;
bottom: 0;
max-height: 85vh;
border-radius: 20px 20px 0 0;
slide-up animation;
```

### Search Bar (Command Style)
```css
background: var(--white);
border: 1px solid var(--border);
border-radius: 12px;
padding: 16px;
no submit button;
full-width input;
```
**Keyboard shortcut visible:** ⌘K in placeholder

---

## Accessibility

### Focus States
```css
*:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  border-radius: 4px;
}

/* Card keyboard navigation */
.keyboard-nav-focus:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}
```

### Touch Targets
- **Minimum:** 48×48px (not 44px)
- **Preferred:** 52×52px

### Screen Reader Support
- Live regions for dynamic content
- Descriptive labels (not just "trend card")
- ARIA alerts for early warnings

### Reduced Motion
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Responsive Breakpoints

| Breakpoint | Width | Columns | Layout |
|------------|-------|---------|--------|
| mobile | < 640px | 1 | Bottom sheet modals, inline stats |
| tablet | 640px+ | 2 | Centered modals, card stats |
| desktop | 1024px+ | 3 | Full-width modals, all features |
| wide | 1280px+ | 3 | max-width: 1200px container |

---

## Density Options

| Mode | Card Padding | Grid Gap | Font Size |
|------|--------------|----------|-----------|
| Compact | 16px | 16px | -5% |
| Comfortable (default) | 24px | 24px | 100% |
| Spacious | 32px | 32px | +5% |

---

## Loading States

### Initial Load
- Skeleton cards with subtle shimmer
- Staggered fade-in (50ms delay between cards)
- Personality tooltips: "Analyzing trends..." → "Crunching numbers..." → "Almost there..."

### Refresh
- Inline spinner (20px) next to "Last Updated"
- Show stale data with indicator
- No skeleton on refresh

### Search
- Inline loading in search bar
- "Searching..." with subtle spinner
- No full-page load

---

## Empty States

### No Results
```
Icon: Search (Lucide)
Headline: "No trends match your search"
Subcopy: "Try clearing filters or searching for something more general"
CTA: [Clear All] [View All Trends]
```

### First Load
```
Icon: TrendingUp (Lucide)
Headline: "Welcome to Pulse"
Subcopy: "Trends will appear here once seeded. Start by adding sample data."
CTA: [Seed Data] [Learn More]
```

---

## Dark Mode Specifics

### True Black Implementation
```css
@media (prefers-color-scheme: dark) {
  :root {
    --background: #000000; /* True black for OLED */
    --surface: #1C1C1E;
    --canvas: #2C2C2E;
    --border: #38383A;
    --text: #F5F5F7; /* Not pure white */
    --text-sec: #86868B;
  }
}
```

### Contrast Optimization
- All text meets WCAG AA minimum (4.5:1)
- Early warning badge uses subtle red-orange gradient
- Charts use 30% opacity fill
- No shadows (use borders instead)

---

## Jobs Filter — What We Removed

### Removed (Simplification)
- ❌ All emoji icons → Replaced with Lucide icons
- ❌ Gradient backgrounds → Solid colors
- ❌ Colored stat cards → Inline stats
- ❌ Trending score progress bar → Just show number
- ❌ "Seed Data" button from header → Moved to command palette
- ❌ "Export CSV" from header → Moved to command palette
- ❌ Settings gear from header → Moved to command palette
- ❌ Footer → Moved legal to settings
- ❌ "You're back online!" toast → Quiet status indicator
- ❌ Keyboard shortcut hint in footer → Show once in onboarding

### Kept (After Testing)
- ✅ Early warning badge (critical for value prop)
- ✅ Growth rate metric (primary insight)
- ✅ Search bar (core interaction)
- ✅ Trend cards (main content)
- ✅ Modal for details (progressive disclosure)
- ✅ Offline mode (key feature)
- ✅ Command palette (power user feature)

---

## Implementation Checklist

### Phase 1 (Foundations) ✅
- [x] Typography system
- [x] Color palette
- [x] Spacing system
- [x] Command palette
- [x] Keyboard shortcuts

### Phase 2 (Refinement) ✅
- [x] Motion system (Apple-standard timing)
- [x] Responsive layouts (mobile-first)
- [x] Bottom sheet modals (mobile)
- [x] Improved error handling
- [x] Smart defaults (auto-focus search, intelligent sort)

### Phase 3 (Polish) ✅
- [x] SF Symbols icons (Lucide throughout)
- [x] True black dark mode (OLED-optimized)
- [x] Micro-interactions (hover, press states)
- [x] Enhanced accessibility (focus states, ARIA)
- [x] Improved empty states
- [x] Better loading states (personality)

---

## Resources

- [Inter Font](https://rsms.me/inter/)
- [Lucide Icons](https://lucide.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)

---

**Maintained by:** Pulse Design Team  
**Last review:** February 16, 2026  
**Philosophy:** Jobs/Ive — Inevitable, Quiet, Confident, Effortless
