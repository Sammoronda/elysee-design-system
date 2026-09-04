> ⛔ **UEBERHOLT (04.09.2026).** Die Beispiele unten zeigen alte Farbwerte (`#c9a961`, `#6366F1`, `#06B6D4`). Nicht verwenden — siehe `LIES-MICH-ZUERST.md`.

# Élysée Maison Design System

Shared shadcn registry for CRM, Investor Portal, and DD Portal. Single source of truth for tokens, theme presets, and custom components.

Registry URL: `https://raw.githubusercontent.com/Sammoronda/elysee-design-system/main/registry.json`

---

## Integration

### Step 1 — Register in `components.json`

Add the registry to your app's `components.json`:

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "app/globals.css",
    "baseColor": "zinc",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  },
  "registries": {
    "@elysee": "https://raw.githubusercontent.com/Sammoronda/elysee-design-system/main/registry.json"
  }
}
```

### Step 2 — Pull the primitive token layer

```bash
npx shadcn add @elysee/primitives
```

This installs `registry/tokens/primitives.css` into your project's styles directory.

### Step 3 — Pull a theme preset

Pick exactly one theme per app:

```bash
# CRM
npx shadcn add @elysee/crm-dark

# Investor Portal
npx shadcn add @elysee/investor-navy

# DD Portal
npx shadcn add @elysee/dd-cyan
```

### Step 4 — Apply the theme

In your root layout, apply the `data-theme` attribute:

```tsx
// CRM — app/layout.tsx
export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body data-theme="elysee-crm">{children}</body>
    </html>
  )
}

// Investor Portal
<body data-theme="elysee-investor">

// DD Portal
<body data-theme="elysee-dd">
```

Import the CSS in your `globals.css`:

```css
@import './primitives.css';
@import './crm-dark.css'; /* or investor-navy.css or dd-cyan.css */
```

### Step 5 — Pull individual components

```bash
npx shadcn add @elysee/kpi-card
npx shadcn add @elysee/source-badge
npx shadcn add @elysee/agent-status-chip
npx shadcn add @elysee/finding-item
npx shadcn add @elysee/eyebrow-label
npx shadcn add @elysee/confidential-watermark
npx shadcn add @elysee/sensitivity-slider
```

Pull blocks:

```bash
npx shadcn add @elysee/kpi-band
npx shadcn add @elysee/document-viewer
npx shadcn add @elysee/qa-thread
```

---

## Themes

### `crm-dark` — CRM Portal

- Background: near-black `#0B0E18`
- Primary: Indigo `#6366F1` — interaction color
- Accent: Gold `#c9a961` — financial numbers, KPI values only
- Atmospheric radial gradient with 8% indigo glow at top-right
- Default: dark only

### `investor-navy` — Investor Portal

- Background: cream `#FAFAF8`
- Primary: Navy `#0a1628` — Parisian private bank identity
- Accent: Gold Bright `#ddb967` — used on headings and key figures
- Portal-specific surface tokens: `--ip-surface-navy`, `--ip-text-on-navy`
- Default: light mode
- Long-form text: use `--font-serif` (Aleo) for memo content

### `dd-cyan` — Due Diligence Portal

- Background: near-black `#0A0C14`
- Primary: Cyan `#06B6D4` — DD agent identity
- Accent: Gold `#c9a961` — financial numbers
- Severity utilities: `.finding-critical`, `.finding-major`, `.finding-minor`, `.finding-positive`
- Verdict tokens: `--dd-verdict-invest`, `--dd-verdict-pass`, `--dd-verdict-refer`, `--dd-verdict-pending`
- Default: dark only

---

## Font Setup

```bash
npx shadcn add @elysee/fonts
```

In your root layout:

```tsx
import { geist, geistMono, aleo } from '@/lib/elysee-fonts'

export default function RootLayout({ children }) {
  return (
    <html lang="de" className={`${geist.variable} ${geistMono.variable} ${aleo.variable}`}>
      <body data-theme="elysee-crm">{children}</body>
    </html>
  )
}
```

Font variables:
- `--font-sans` → Geist (default UI text)
- `--font-mono` → Geist Mono (KPI numbers, source badges, code)
- `--font-serif` → Aleo (Investor Portal memo text only)

---

## Token Usage Rules

### Gold accent discipline

Gold (`var(--accent)`, `var(--e-gold)`) is reserved for financial figures, KPI values, and key labels. It must NEVER appear on interactive buttons, links, or navigation items — that dilutes its gravitas.

### No hardcoded hex values

All component styles use CSS variables. Never write `color: #c9a961` in component code — always `color: var(--accent)` or `color: var(--e-gold)`.

### Spacing on 8px grid

Use `var(--e-space-*)` tokens or Tailwind spacing classes (both map to the 8px grid):
- `--e-space-1`: 4px
- `--e-space-2`: 8px
- `--e-space-4`: 16px
- `--e-space-6`: 24px
- `--e-space-8`: 32px

---

## Anti-KI-look requirements

Élysée portals must not look AI-generated or template-derived. Enforcement:

1. Asymmetric layouts — hero KPI card spans 2 columns while others are 1 column
2. Micro-animations — staggered load delays (`animationDelay: i * 60ms`), pulse on agent chips
3. Atmospheric gradients — each theme has `--bg-gradient` applied to the page container
4. Monospace numbers — all financial figures use `var(--font-mono)` for tabular-num precision
5. Sentence-case labels in German where applicable — professional tone, not app-template English

---

## Repository structure

```
registry.json           shadcn registry manifest
registry/tokens/        primitives.css, fonts.ts
registry/themes/        crm-dark.css, investor-navy.css, dd-cyan.css
registry/ui/            7 custom components (TSX)
registry/blocks/        3 composite blocks (TSX)
examples/               components.json.example
studio/README.md        Theme tuning workflow
test-app/               Next.js 15 demo
```
