---
name: figma-to-front-expert
description: Expert skill for implementing Vue 3 components from Figma designs with pixel-perfect precision. Use this skill whenever the user wants to create Vue components from Figma, implement a design system, convert Figma to front-end code, or needs help with Vue 3 + TypeScript + SCSS component development. Also use when the user mentions design tokens, component libraries, or asks to match Figma designs exactly. This skill ensures zero hallucination by following strict Figma MCP workflows and design token mappings.
---

# Figma to Front-End Expert

Transform Figma designs into production-ready Vue 3 components with pixel-perfect accuracy and zero hallucination.

## Core Philosophy

**Never guess. Always extract.** Before writing any CSS or component code, use Figma MCP tools to get the exact values. The design tokens, dimensions, and spacing must come from `get_design_context`, not assumptions.

## When to Use This Skill

- Implementing Vue 3 components from Figma designs
- Building design systems with strict Figma-to-code fidelity
- Converting Figma frames to production components
- Creating component libraries with design token systems
- Any task requiring pixel-perfect matching between design and code

## Stack Assumptions

This skill assumes the following stack (adjust if user specifies different):

| Technology | Version | Purpose |
|---|---|---|
| Vue 3 | ^3.5 | Composition API with `<script setup>` |
| TypeScript | ^5.7 | Strict mode |
| SCSS | via `sass` | Component styling |
| Vite | ^6 | Dev server + build |
| @solar-icons/vue | latest | Icon library |

## Mandatory Workflow

### Step 1: Extract Design Data from Figma

**CRITICAL**: Never write CSS before calling Figma MCP tools.

```bash
# Get exact layout, colors, borders, spacing
get_design_context(fileKey, nodeId)

# Get visual reference
get_screenshot(fileKey, nodeId)
```

The data returned is the **source of truth**. Do not approximate or guess values.

### Step 2: Map Figma Tokens to CSS Variables

Figma exposes values as semantic tokens with hex fallbacks. **Always use the CSS variable equivalent, never the hex value.**

#### Token Mapping Reference

| Figma Token Pattern | CSS Variable | Usage |
|---|---|---|
| `var(--Backgrounds-bg-base, #F8FAFF)` | `var(--veo-bg-base)` | Base background |
| `var(--Backgrounds-bg-surface, #FFFFFF)` | `var(--veo-bg-surface)` | Surface background |
| `var(--Borders-border-default, #E2E8F4)` | `var(--veo-border-default)` | Default border |
| `var(--Borders-border-strong, ...)` | `var(--veo-border-strong)` | Strong border |
| `var(--Text-text-primary, #0D1A36)` | `var(--veo-text-primary)` | Primary text |
| `var(--Text-text-secondary, #2E4878)` | `var(--veo-text-secondary)` | Secondary text |
| `var(--Text-text-muted, #5A6A8A)` | `var(--veo-text-muted)` | Muted text |
| `var(--Brand-brand-default, #2F6FED)` | `var(--veo-brand-default)` | Brand primary |
| `var(--Status-success, #16A34A)` | `var(--veo-status-success)` | Success state |
| `var(--Status-error, #DC2626)` | `var(--veo-status-error)` | Error state |
| `var(--Status-warning, #D97706)` | `var(--veo-status-warning)` | Warning state |
| `var(--Status-info, #1A3A8F)` | `var(--veo-status-info)` | Info state |

#### Token Prefix Convention

All design tokens use the `--veo-` prefix. Categories:

- `--veo-bg-*` — backgrounds
- `--veo-border-*` — borders
- `--veo-text-*` — text colors
- `--veo-brand-*` — brand colors
- `--veo-status-*` — status colors
- `--veo-font-*` — typography
- `--veo-radius-*` — border radius
- `--veo-shadow-*` — shadows
- `--veo-transition-*` — animations

### Step 3: Extract Exact Dimensions and Spacing

Pull values directly from `get_design_context` response:

- **Positions**: `absoluteBoundingBox` reveals overlap amounts for stacked elements
- **Sizes**: `size.x`, `size.y` for width/height
- **Spacing**: `layoutMode: HORIZONTAL/VERTICAL` with `itemSpacing` and `paddingLeft/Right/Top/Bottom`
- **Borders**: `strokeWeight` and `strokes` array
- **Radius**: `cornerRadius` or individual `rectangleCornerRadii`

**Example**: For `AvatarStack` overlap calculation:
```
// From Figma data:
// lg (38px): child[0] x=0, child[1] x=34px → overlap = 38-34 = 4px
// md (32px): child[0] x=0, child[1] x=30px → overlap = 32-30 = 2px
// sm (24px): child[0] x=0, child[1] x=23px → overlap = 24-23 = 1px

// CSS implementation:
&__item:not(:first-child) {
  &.-lg { margin-left: -4px; }
  &.-md { margin-left: -2px; }
  &.-sm { margin-left: -1px; }
}
```

### Step 4: Validate with Playwright

After implementing, verify pixel-perfect accuracy:

```bash
# Navigate to Storybook story
browser_navigate → story URL

# Capture rendered output
browser_take_screenshot

# Compare with Figma screenshot
# Adjust until perfect match
```

Only mark as complete after visual validation passes.

## Component Structure Standards

### File Organization

```
ComponentName/
├── ComponentName.vue        ← script + template + styles
├── ComponentName.types.ts   ← local TypeScript types
├── ComponentName.stories.ts ← Storybook stories (optional but recommended)
└── index.ts                 ← public export
```

### Vue Component Template

```vue
<script setup lang="ts">
// 1. Vue core imports
import { computed, ref } from 'vue'

// 2. External packages
import { SomeIcon } from '@solar-icons/vue'

// 3. Internal (@/...)
import { VeoButton } from '@/components/primitives/Button'

// 4. Local types (./...)
import type { ComponentProps } from './ComponentName.types'

// Props with defaults
const props = withDefaults(defineProps<ComponentProps>(), {
  variant: 'default',
  size: 'md',
})

// Computed class list (no ternaries in template)
const classList = computed(() => [
  'veo-component',
  `-${props.variant}`,
  `-${props.size}`,
  { '-disabled': props.disabled },
])
</script>

<template>
  <div :class="classList">
    <slot>
      {{ label }}
    </slot>
  </div>
</template>

<style lang="scss">
// BEM with veo- prefix
.veo-component {
  // Use tokens, never literals
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
  color: var(--veo-text-primary);
  
  // Variants
  &.-primary {
    background-color: var(--veo-brand-default);
    color: white;
  }
  
  &.-disabled {
    opacity: 0.5;
    pointer-events: none;
  }
  
  // Element
  &__icon {
    color: var(--veo-text-secondary);
  }
  
  // Modifier
  &.-lg {
    padding: var(--veo-spacing-lg);
  }
}
</style>
```

### TypeScript Types Pattern

```typescript
// ComponentName.types.ts
import type { Variant, Size } from '@/constants'

export interface ComponentProps {
  variant?: Variant
  size?: Size
  disabled?: boolean
  label?: string
}

export type ComponentVariant = 'default' | 'primary' | 'secondary'
export type ComponentSize = 'sm' | 'md' | 'lg'
```

### Public Export Pattern

```typescript
// ComponentName/index.ts
export { default as VeoComponentName } from './ComponentName.vue'
export type { ComponentProps, ComponentVariant } from './ComponentName.types'
```

## Critical Rules

### 1. Comment Policy

**Do not comment the obvious.** Comments explain *why*, not *what*.

```typescript
// ❌ Remove — obvious
/** Visual color variant of the badge. */
variant?: BadgeVariant

// ✅ Keep — non-obvious reasoning
// Primitives are intentionally single-word (Badge, Button…)
'vue/multi-word-component-names': 'off'

// ✅ Keep — exception to token scale
font-size: 0.8125rem; // 13px — outside token scale (xs=12, sm=14)
```

### 2. BEM Naming Convention

- Block: `veo-component-name`
- Element: `veo-component-name__element`
- Modifier: `veo-component-name.-modifier`

```scss
.veo-button {
  &__icon { /* element */ }
  &.-primary { /* modifier */ }
  &.-disabled { /* modifier */ }
}
```

### 3. Computed Class Lists

Never use ternaries in templates. Always use `computed`:

```vue
<script setup lang="ts">
const classList = computed(() => [
  'veo-component',
  `-${props.variant}`,
  `-${props.size}`,
  { '-disabled': props.disabled },
  { '-active': isActive.value },
])
</script>

<template>
  <div :class="classList">...</div>
</template>
```

### 4. Design Token Usage

**Never use literal values.** Always reference tokens:

```scss
// ❌ Wrong
background-color: #FFFFFF;
border-radius: 8px;
font-size: 14px;

// ✅ Correct
background-color: var(--veo-bg-surface);
border-radius: var(--veo-radius-md);
font-size: var(--veo-font-size-sm);
```

### 5. Import Order (Enforced by ESLint)

1. `builtin` — Node.js core modules
2. `external` — npm packages
3. `internal` — `@/...` paths
4. `parent` — `../...`
5. `sibling` — `./...`
6. `type` — type imports

Blank line required between groups. Alphabetical within groups.

### 6. Icon Usage

Always use `VeoIcon` wrapper within design system components:

```vue
<script setup lang="ts">
import { VeoIcon } from '@/components/primitives/Icon'
</script>

<template>
  <!-- Decorative icons -->
  <VeoIcon icon="Home" :size="20" aria-hidden="true" />
  
  <!-- With semantic color -->
  <VeoIcon icon="Settings" :size="16" variant="muted" />
  
  <!-- Different weight -->
  <VeoIcon icon="AddCircle" :size="24" weight="Bold" />
</template>
```

**Rules**:
- Always `aria-hidden="true"` for decorative icons
- Size as number without unit: `:size="16"`, not `size="16px"`
- Never set `color` inline — use variant or inherit via `currentColor`
- Default weight is `Linear`

### 7. Props and Defaults

```typescript
// Use withDefaults + enums from constants
import { Variant, Size } from '@/constants'

interface Props {
  variant?: Variant
  size?: Size
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: Variant.Default,
  size: Size.Medium,
  disabled: false,
})
```

### 8. Slots with Fallbacks

```vue
<template>
  <button>
    <slot name="icon">
      <VeoIcon v-if="icon" :icon="icon" />
    </slot>
    
    <slot>
      {{ label }}
    </slot>
  </button>
</template>
```

### 9. Accessibility Requirements

- Use `focus-visible-ring` mixin for keyboard focus
- Add `aria-disabled` when disabled
- Include `aria-label` for icon-only buttons
- Ensure color contrast meets WCAG AA

```scss
.veo-button {
  @include focus-visible-ring;
  
  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.5;
    pointer-events: none;
  }
}
```

## Storybook Integration

Stories are **living documentation** and must stay in sync with components.

### Basic Story Structure

```typescript
// ComponentName.stories.ts
import type { Meta, StoryObj } from '@storybook/vue3'
import { VeoComponentName } from './index'

const meta: Meta<typeof VeoComponentName> = {
  title: 'Primitives/ComponentName',
  component: VeoComponentName,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary', 'secondary'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
  args: {
    variant: 'default',
    size: 'md',
    label: 'Component Label',
  },
  // Context wrapper for components with fixed width
  decorators: [
    () => ({ template: '<div style="width: 220px;"><story /></div>' }),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

// Playground story (always first)
export const Playground: Story = {}

// All variants in one view
export const AllVariants: Story = {
  render: () => ({
    components: { VeoComponentName },
    template: `
      <div style="display: flex; gap: 16px;">
        <VeoComponentName variant="default" label="Default" />
        <VeoComponentName variant="primary" label="Primary" />
        <VeoComponentName variant="secondary" label="Secondary" />
      </div>
    `,
  }),
}

// Specific use case
export const WithIcon: Story = {
  args: {
    icon: 'Home',
    label: 'Home',
  },
}
```

### Story Maintenance Rules

| Component Change | Story Update Required |
|---|---|
| New prop added | Add to `argTypes` + `args` + demo story |
| Prop removed | Remove from all stories |
| New variant/state | Add to `AllVariants` story |
| Default changed | Update `args` in `meta` |
| Visual change | Re-validate with Playwright |

## Available Mixins

```scss
// Focus ring for keyboard navigation
@include focus-visible-ring;

// Text truncation with ellipsis
@include truncate;

// Visually hidden but accessible
@include sr-only;

// Flexbox helpers
@include flex-center;
@include flex-between;

// Elevation shadows
@include elevation('md'); // sm|md|lg|xl

// Media queries
@include breakpoint('md') {
  // styles for ≥768px
}

// Custom scrollbar
@include custom-scrollbar;
```

## Typography Tokens

Use Figma text style names mapped to SCSS mixins:

```scss
// _typography.scss defines these mixins
@mixin heading-xl { /* ... */ }
@mixin heading-lg { /* ... */ }
@mixin body-md { /* ... */ }
@mixin body-sm { /* ... */ }
@mixin caption { /* ... */ }

// Usage in components
.veo-card {
  &__title {
    @include heading-lg;
  }
  
  &__description {
    @include body-sm;
  }
}
```

## Checklist for Every Component

**Before Implementation**:
- [ ] Call `get_design_context` with Figma file key and node ID
- [ ] Call `get_screenshot` for visual reference
- [ ] Map all Figma tokens to `--veo-*` equivalents
- [ ] Extract exact dimensions, spacing, positioning from response data

**During Implementation**:
- [ ] Create folder: `ComponentName/` with all required files
- [ ] Use `<script setup lang="ts">` with typed props
- [ ] Define defaults via `withDefaults` using constants
- [ ] Build `classList` with `computed` (no template ternaries)
- [ ] Write SCSS with BEM + `veo-` prefix
- [ ] Use only `var(--veo-*)` tokens, never literals
- [ ] Implement slots with prop fallbacks
- [ ] Add accessibility: focus-visible, aria attributes
- [ ] Export in `index.ts` and main `src/index.ts`

**After Implementation**:
- [ ] Navigate to Storybook story with Playwright
- [ ] Take screenshot with `browser_take_screenshot`
- [ ] Compare with Figma `get_screenshot`
- [ ] Adjust until pixel-perfect
- [ ] Write/update Storybook stories
- [ ] Mark complete only after validation passes

## Common Patterns

### Size Variants

```scss
.veo-button {
  // Base styles
  
  &.-sm {
    height: var(--veo-height-sm);
    padding: var(--veo-spacing-xs) var(--veo-spacing-sm);
    font-size: var(--veo-font-size-sm);
  }
  
  &.-md {
    height: var(--veo-height-md);
    padding: var(--veo-spacing-sm) var(--veo-spacing-md);
    font-size: var(--veo-font-size-md);
  }
  
  &.-lg {
    height: var(--veo-height-lg);
    padding: var(--veo-spacing-md) var(--veo-spacing-lg);
    font-size: var(--veo-font-size-lg);
  }
}
```

### Color Variants

```scss
.veo-badge {
  &.-default {
    background-color: var(--veo-bg-base);
    color: var(--veo-text-primary);
    border-color: var(--veo-border-default);
  }
  
  &.-primary {
    background-color: var(--veo-brand-subtle);
    color: var(--veo-brand-text);
    border-color: var(--veo-brand-default);
  }
  
  &.-success {
    background-color: var(--veo-status-success-subtle);
    color: var(--veo-status-success-text);
    border-color: var(--veo-status-success);
  }
}
```

### State Management

```vue
<script setup lang="ts">
import { ref, computed } from 'vue'

const isOpen = ref(false)
const isLoading = ref(false)

const classList = computed(() => [
  'veo-dropdown',
  { '-open': isOpen.value },
  { '-loading': isLoading.value },
])

const toggle = () => {
  if (!isLoading.value) {
    isOpen.value = !isOpen.value
  }
}
</script>
```

## Anti-Patterns to Avoid

### ❌ Don't Guess Values

```scss
// ❌ Wrong — guessed value
border-radius: 8px;

// ✅ Correct — extracted from Figma
border-radius: var(--veo-radius-md); // Maps to Figma's 8px
```

### ❌ Don't Use Hex Colors

```scss
// ❌ Wrong — literal hex
background-color: #F8FAFF;

// ✅ Correct — semantic token
background-color: var(--veo-bg-base);
```

### ❌ Don't Use Template Ternaries

```vue
<!-- ❌ Wrong -->
<div :class="[
  'veo-button',
  variant === 'primary' ? '-primary' : '-default',
  disabled ? '-disabled' : ''
]">

<!-- ✅ Correct -->
<div :class="classList">
```

### ❌ Don't Skip Figma Extraction

```typescript
// ❌ Wrong — writing code before checking Figma
// "I'll just make it look nice and adjust later"

// ✅ Correct — extract first, code second
// 1. get_design_context(fileKey, nodeId)
// 2. Map tokens
// 3. Write code with exact values
```

### ❌ Don't Import Icons Directly

```vue
<!-- ❌ Wrong — in design system components -->
<script setup lang="ts">
import { Eye } from '@solar-icons/vue'
</script>

<!-- ✅ Correct -->
<script setup lang="ts">
import { VeoIcon } from '@/components/primitives/Icon'
</script>
<template>
  <VeoIcon icon="Eye" />
</template>
```

## Working with Existing Components

When modifying existing components:

1. **Read current implementation** — understand the structure
2. **Check Figma** — verify design hasn't changed
3. **Update types** — modify `ComponentName.types.ts` if props change
4. **Update stories** — keep stories in sync with component API
5. **Validate visually** — re-run Playwright validation
6. **Update exports** — ensure public API is current

## Questions to Ask the User

When starting a new component implementation:

1. **Figma Details**:
   - What's the Figma file key?
   - What's the node ID for this component?
   - Are there multiple variants/states to implement?

2. **Component Scope**:
   - Is this a primitive, UI component, or layout component?
   - What props should be customizable?
   - Are there size/variant options?

3. **Integration**:
   - Does this component depend on other components?
   - Should it be exported in the public API?
   - Do you need Storybook stories?

4. **Validation**:
   - Should we validate with Playwright after implementation?
   - Are there specific states/variants to test?

## Success Criteria

A component is complete when:

1. ✅ All values extracted from Figma (no guesses)
2. ✅ All colors use `--veo-*` tokens (no hex)
3. ✅ All spacing/sizing uses tokens (no literals)
4. ✅ BEM naming with `veo-` prefix
5. ✅ TypeScript types defined
6. ✅ Props with proper defaults
7. ✅ Computed class lists (no template ternaries)
8. ✅ Accessibility implemented
9. ✅ Slots with fallbacks where appropriate
10. ✅ Storybook stories created/updated
11. ✅ Playwright validation passed
12. ✅ Exported in public API
13. ✅ Zero ESLint errors

## Final Notes

This skill enforces a **zero-hallucination workflow**. Every CSS value, every color, every spacing unit must come from Figma MCP extraction. This eliminates the common problem of AI "eyeballing" designs and creating approximations that drift from the source.

The design token system creates a contract: Figma defines the tokens, the code references them, and runtime customization happens through CSS variables. This three-layer approach (Figma → SCSS tokens → CSS vars) enables both compile-time and runtime theming while maintaining pixel-perfect fidelity to the original design.

When in doubt, extract more data from Figma. When tempted to approximate, stop and call `get_design_context` instead. The few seconds spent on MCP calls save hours of back-and-forth adjustments.
