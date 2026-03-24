# Design Token Reference

Complete mapping between Figma tokens and CSS variables for the @veo/ui design system.

## Token Naming Convention

All CSS variables follow the pattern: `--veo-{category}-{semantic-name}`

### Categories

- `bg` — Background colors
- `border` — Border colors and styles
- `text` — Text colors
- `brand` — Brand/primary colors
- `accent` — Accent/secondary colors
- `status` — Status indicators (success, error, warning, info)
- `font` — Font families and typography
- `radius` — Border radius values
- `shadow` — Box shadow presets
- `spacing` — Layout spacing
- `transition` — Animation timing
- `color` — Raw color palette (use sparingly, prefer semantic tokens)

## Complete Token Mapping

### Backgrounds

| Figma Token | CSS Variable | Light Value | Dark Value | Usage |
|---|---|---|---|---|
| `--Backgrounds-bg-base` | `--veo-bg-base` | `#F8FAFF` | `#050810` | Page background |
| `--Backgrounds-bg-surface` | `--veo-bg-surface` | `#FFFFFF` | `#0A0F1C` | Card/panel background |
| `--Backgrounds-bg-subtle` | `--veo-bg-subtle` | `#F1F5FB` | `#0F1623` | Hover states, subtle fills |
| `--Backgrounds-bg-muted` | `--veo-bg-muted` | `#E8EEF7` | `#141B2E` | Disabled backgrounds |

### Text Colors

| Figma Token | CSS Variable | Light Value | Dark Value | Usage |
|---|---|---|---|---|
| `--Text-text-primary` | `--veo-text-primary` | `#0D1A36` | `#EEF2FF` | Primary text, headings |
| `--Text-text-secondary` | `--veo-text-secondary` | `#2E4878` | `#B0BCDA` | Secondary text, descriptions |
| `--Text-text-muted` | `--veo-text-muted` | `#5A6A8A` | `#7888AA` | Subtle text, placeholders |
| `--Text-text-disabled` | `--veo-text-disabled` | `#9CAAC4` | `#4A5570` | Disabled text |
| `--Text-text-inverse` | `--veo-text-inverse` | `#FFFFFF` | `#0D1A36` | Text on dark backgrounds |

### Borders

| Figma Token | CSS Variable | Light Value | Dark Value | Usage |
|---|---|---|---|---|
| `--Borders-border-default` | `--veo-border-default` | `#E2E8F4` | `rgba(255,255,255,0.07)` | Standard borders |
| `--Borders-border-strong` | `--veo-border-strong` | `#C9D3E6` | `rgba(255,255,255,0.12)` | Emphasized borders |
| `--Borders-border-subtle` | `--veo-border-subtle` | `#F1F5FB` | `rgba(255,255,255,0.04)` | Subtle separators |
| `--Borders-border-focus` | `--veo-border-focus` | `#2F6FED` | `#4D8EFF` | Focus rings |

### Brand Colors

| Figma Token | CSS Variable | Light Value | Dark Value | Usage |
|---|---|---|---|---|
| `--Brand-brand-default` | `--veo-brand-default` | `#2F6FED` | `#2F6FED` | Primary brand color |
| `--Brand-brand-hover` | `--veo-brand-hover` | `#2350C8` | `#4D8EFF` | Hover state |
| `--Brand-brand-active` | `--veo-brand-active` | `#1A3A8F` | `#6BA3FF` | Active/pressed state |
| `--Brand-brand-subtle` | `--veo-brand-subtle` | `#E8F2FF` | `rgba(47,111,237,0.15)` | Subtle backgrounds |
| `--Brand-brand-text` | `--veo-brand-text` | `#1A3A8F` | `#4D8EFF` | Text on brand backgrounds |

### Accent Colors

| Figma Token | CSS Variable | Light Value | Dark Value | Usage |
|---|---|---|---|---|
| `--Accent-accent-default` | `--veo-accent-default` | `#0096AA` | `#0CBED6` | Secondary accent |
| `--Accent-accent-hover` | `--veo-accent-hover` | `#007A8A` | `#2DD4E8` | Accent hover |
| `--Accent-accent-subtle` | `--veo-accent-subtle` | `#E0F7FA` | `rgba(12,190,214,0.15)` | Accent backgrounds |

### Status Colors

#### Success

| Figma Token | CSS Variable | Light Value | Dark Value |
|---|---|---|---|
| `--Status-success` | `--veo-status-success` | `#16A34A` | `#34D399` |
| `--Status-success-hover` | `--veo-status-success-hover` | `#15803D` | `#4ADE80` |
| `--Status-success-subtle` | `--veo-status-success-subtle` | `#DCFCE7` | `rgba(52,211,153,0.15)` |
| `--Status-success-text` | `--veo-status-success-text` | `#15803D` | `#34D399` |

#### Error

| Figma Token | CSS Variable | Light Value | Dark Value |
|---|---|---|---|
| `--Status-error` | `--veo-status-error` | `#DC2626` | `#F87171` |
| `--Status-error-hover` | `--veo-status-error-hover` | `#B91C1C` | `#FCA5A5` |
| `--Status-error-subtle` | `--veo-status-error-subtle` | `#FEE2E2` | `rgba(248,113,113,0.15)` |
| `--Status-error-text` | `--veo-status-error-text` | `#B91C1C` | `#F87171` |

#### Warning

| Figma Token | CSS Variable | Light Value | Dark Value |
|---|---|---|---|
| `--Status-warning` | `--veo-status-warning` | `#D97706` | `#FBBF24` |
| `--Status-warning-hover` | `--veo-status-warning-hover` | `#B45309` | `#FCD34D` |
| `--Status-warning-subtle` | `--veo-status-warning-subtle` | `#FEF3C7` | `rgba(251,191,36,0.15)` |
| `--Status-warning-text` | `--veo-status-warning-text` | `#B45309` | `#FBBF24` |

#### Info

| Figma Token | CSS Variable | Light Value | Dark Value |
|---|---|---|---|
| `--Status-info` | `--veo-status-info` | `#1A3A8F` | `#4D8EFF` |
| `--Status-info-hover` | `--veo-status-info-hover` | `#0F2557` | `#6BA3FF` |
| `--Status-info-subtle` | `--veo-status-info-subtle` | `#E0E7FF` | `rgba(77,142,255,0.15)` |
| `--Status-info-text` | `--veo-status-info-text` | `#0F2557` | `#4D8EFF` |

## Typography Tokens

### Font Families

| Figma Layer | CSS Variable | Default Value | Override Variable |
|---|---|---|---|
| Display text | `--veo-font-display` | `'Montserrat', sans-serif` | `$veo-font-display` |
| Body/UI text | `--veo-font-body` | `'DM Sans', sans-serif` | `$veo-font-body` |
| Monospace | `--veo-font-mono` | `'JetBrains Mono', monospace` | `$veo-font-mono` |

### Font Sizes

| Token | Value | Usage |
|---|---|---|
| `--veo-font-size-xxxs` | `9px` | Micro labels |
| `--veo-font-size-xxs` | `10px` | Tiny text |
| `--veo-font-size-xs` | `12px` | Small labels |
| `--veo-font-size-sm` | `14px` | Body text small |
| `--veo-font-size-md` | `16px` | Body text default |
| `--veo-font-size-lg` | `18px` | Body text large |
| `--veo-font-size-xl` | `20px` | Subheadings |
| `--veo-font-size-2xl` | `24px` | Headings |
| `--veo-font-size-3xl` | `32px` | Large headings |
| `--veo-font-size-4xl` | `40px` | Display text |
| `--veo-font-size-5xl` | `48px` | Hero text |
| `--veo-font-size-6xl` | `64px` | Massive headings |

### Font Weights

| Token | Value |
|---|---|
| `--veo-font-weight-light` | `300` |
| `--veo-font-weight-regular` | `400` |
| `--veo-font-weight-medium` | `500` |
| `--veo-font-weight-semibold` | `600` |
| `--veo-font-weight-bold` | `700` |
| `--veo-font-weight-extrabold` | `800` |
| `--veo-font-weight-black` | `900` |

### Line Heights

| Token | Value | Usage |
|---|---|---|
| `--veo-line-height-xxs` | `1` | Tight, headings |
| `--veo-line-height-xs` | `1.25` | Compact |
| `--veo-line-height-sm` | `1.375` | UI elements |
| `--veo-line-height-md` | `1.5` | Body text default |
| `--veo-line-height-lg` | `1.625` | Relaxed |
| `--veo-line-height-xl` | `1.75` | Spacious |
| `--veo-line-height-2xl` | `2` | Very spacious |
| `--veo-line-height-3xl` | `2.5` | Maximum |

## Border Radius

**Base**: `$veo-radius-base: 8px` (customizable via SCSS `!default`)

All other radius values derive from the base:

| Token | Calculation | Default Value |
|---|---|---|
| `--veo-radius-xxs` | `base * 0.25` | `2px` |
| `--veo-radius-xs` | `base * 0.5` | `4px` |
| `--veo-radius-sm` | `base * 0.75` | `6px` |
| `--veo-radius-md` | `base * 1` | `8px` |
| `--veo-radius-lg` | `base * 1.5` | `12px` |
| `--veo-radius-xl` | `base * 2` | `16px` |
| `--veo-radius-xxl` | `base * 2.25` | `18px` |
| `--veo-radius-full` | `9999px` | `9999px` |

## Spacing Scale

| Token | Value | Usage |
|---|---|---|
| `--veo-spacing-xxxs` | `2px` | Micro gaps |
| `--veo-spacing-xxs` | `4px` | Tiny spacing |
| `--veo-spacing-xs` | `8px` | Small padding |
| `--veo-spacing-sm` | `12px` | Compact spacing |
| `--veo-spacing-md` | `16px` | Default spacing |
| `--veo-spacing-lg` | `24px` | Large spacing |
| `--veo-spacing-xl` | `32px` | Extra large |
| `--veo-spacing-2xl` | `40px` | Huge gaps |
| `--veo-spacing-3xl` | `48px` | Section spacing |
| `--veo-spacing-4xl` | `64px` | Major sections |
| `--veo-spacing-5xl` | `80px` | Hero spacing |
| `--veo-spacing-6xl` | `96px` | Maximum |

## Shadows

| Token | Value |
|---|---|
| `--veo-shadow-xs` | `0 1px 2px 0 rgba(0, 0, 0, 0.05)` |
| `--veo-shadow-sm` | `0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)` |
| `--veo-shadow-md` | `0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)` |
| `--veo-shadow-lg` | `0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)` |
| `--veo-shadow-xl` | `0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)` |
| `--veo-shadow-2xl` | `0 25px 50px -12px rgba(0, 0, 0, 0.25)` |

## Transitions

| Token | Value | Usage |
|---|---|---|
| `--veo-transition-fast` | `150ms` | Quick interactions |
| `--veo-transition-normal` | `250ms` | Default animations |
| `--veo-transition-slow` | `400ms` | Smooth transitions |

### Easing Functions

| Token | Value |
|---|---|
| `--veo-ease-in` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--veo-ease-out` | `cubic-bezier(0, 0, 0.2, 1)` |
| `--veo-ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` |

## Component-Specific Heights

| Token | Value | Usage |
|---|---|---|
| `--veo-height-xs` | `24px` | Compact buttons, inputs |
| `--veo-height-sm` | `32px` | Small controls |
| `--veo-height-md` | `40px` | Default controls |
| `--veo-height-lg` | `48px` | Large buttons |
| `--veo-height-xl` | `56px` | Prominent controls |

## Z-Index Scale

| Token | Value | Usage |
|---|---|---|
| `--veo-z-base` | `0` | Normal flow |
| `--veo-z-dropdown` | `1000` | Dropdowns, tooltips |
| `--veo-z-sticky` | `1100` | Sticky headers |
| `--veo-z-overlay` | `1200` | Overlays, backdrops |
| `--veo-z-modal` | `1300` | Modals, dialogs |
| `--veo-z-popover` | `1400` | Popovers above modals |
| `--veo-z-toast` | `1500` | Notifications |
| `--veo-z-tooltip` | `1600` | Tooltips |

## Usage Examples

### Extracting from Figma Data

When Figma returns:
```json
{
  "fills": [
    {
      "type": "SOLID",
      "color": "var(--Backgrounds-bg-surface, #FFFFFF)"
    }
  ],
  "strokes": [
    {
      "type": "SOLID",
      "color": "var(--Borders-border-default, #E2E8F4)"
    }
  ]
}
```

Map to CSS:
```scss
.component {
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
}
```

### Custom Token Values Per Project

Projects can override tokens via SCSS variables:

```scss
// project-theme.scss
$veo-brand-default: #F05A28;
$veo-brand-hover: #D44E20;
$veo-font-body: 'Inter', sans-serif;
$veo-radius-base: 4px;

@use '@veo/ui/styles';
```

Or via CSS custom properties at runtime:

```css
:root {
  --veo-brand-default: #F05A28;
  --veo-brand-hover: #D44E20;
  --veo-font-body: 'Inter', sans-serif;
  --veo-radius-md: 4px;
}
```

## Token Selection Priority

1. **Semantic tokens first** — Use `--veo-text-primary` instead of `--veo-color-gray-900`
2. **Component-specific if available** — Use `--veo-height-md` instead of `40px`
3. **Scale tokens second** — Use `--veo-spacing-md` instead of `16px`
4. **Raw palette last** — Only use `--veo-color-*` when semantic tokens don't fit

## Dark Mode Handling

All semantic tokens automatically adapt to dark mode via CSS custom properties. Components don't need dark mode logic — just use the tokens:

```scss
.component {
  // Automatically adapts to light/dark
  background-color: var(--veo-bg-surface);
  color: var(--veo-text-primary);
  border-color: var(--veo-border-default);
}
```

The theme system swaps token values based on `[data-theme="dark"]` or `@media (prefers-color-scheme: dark)`.
