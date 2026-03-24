# Implementation Examples

Real-world examples of implementing components using the Figma-to-Front workflow.

## Example 1: Button Component

### Step 1: Extract from Figma

```bash
# Called Figma MCP tools
get_design_context(fileKey: "abc123", nodeId: "456:789")
get_screenshot(fileKey: "abc123", nodeId: "456:789")
```

**Figma Data Received**:
```json
{
  "name": "Button/Primary/Medium",
  "type": "COMPONENT",
  "absoluteBoundingBox": { "width": 120, "height": 40 },
  "fills": [
    { "color": "var(--Brand-brand-default, #2F6FED)" }
  ],
  "strokes": [
    { "color": "var(--Brand-brand-default, #2F6FED)", "strokeWeight": 1 }
  ],
  "cornerRadius": 8,
  "paddingLeft": 16,
  "paddingRight": 16,
  "itemSpacing": 8,
  "children": [
    {
      "type": "TEXT",
      "characters": "Click me",
      "style": {
        "fontFamily": "DM Sans",
        "fontSize": 14,
        "fontWeight": 500,
        "lineHeight": { "value": 20 }
      },
      "fills": [{ "color": "#FFFFFF" }]
    }
  ]
}
```

### Step 2: Map Tokens

| Figma Value | CSS Token | Mapped Value |
|---|---|---|
| `var(--Brand-brand-default, #2F6FED)` | `var(--veo-brand-default)` | `#2F6FED` |
| `cornerRadius: 8` | `var(--veo-radius-md)` | `8px` |
| `paddingLeft/Right: 16` | `var(--veo-spacing-md)` | `16px` |
| `itemSpacing: 8` | `gap: var(--veo-spacing-xs)` | `8px` |
| `fontSize: 14` | `var(--veo-font-size-sm)` | `14px` |
| `fontWeight: 500` | `var(--veo-font-weight-medium)` | `500` |

### Step 3: Implement Component

```vue
<script setup lang="ts">
import { computed } from 'vue'
import type { ButtonProps } from './Button.types'
import { VeoIcon } from '@/components/primitives/Icon'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
})

const classList = computed(() => [
  'veo-button',
  `-${props.variant}`,
  `-${props.size}`,
  { '-disabled': props.disabled },
  { '-icon-only': props.iconOnly },
])
</script>

<template>
  <button
    :class="classList"
    :disabled="disabled"
    :aria-disabled="disabled"
  >
    <VeoIcon
      v-if="icon"
      :icon="icon"
      :size="16"
      aria-hidden="true"
    />
    <slot>{{ label }}</slot>
  </button>
</template>

<style lang="scss">
.veo-button {
  // Base styles from Figma data
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--veo-spacing-xs); // itemSpacing: 8
  padding: 0 var(--veo-spacing-md); // paddingLeft/Right: 16
  height: var(--veo-height-md); // height: 40
  border-radius: var(--veo-radius-md); // cornerRadius: 8
  font-size: var(--veo-font-size-sm); // fontSize: 14
  font-weight: var(--veo-font-weight-medium); // fontWeight: 500
  line-height: 1.25; // lineHeight: 20/16
  border: 1px solid transparent;
  cursor: pointer;
  transition: all var(--veo-transition-fast);
  
  @include focus-visible-ring;
  
  // Primary variant — from fills/strokes
  &.-primary {
    background-color: var(--veo-brand-default);
    border-color: var(--veo-brand-default);
    color: white;
    
    &:hover:not(:disabled) {
      background-color: var(--veo-brand-hover);
      border-color: var(--veo-brand-hover);
    }
  }
  
  // Size variants
  &.-sm {
    height: var(--veo-height-sm);
    padding: 0 var(--veo-spacing-sm);
    font-size: var(--veo-font-size-xs);
    gap: var(--veo-spacing-xxs);
  }
  
  &.-lg {
    height: var(--veo-height-lg);
    padding: 0 var(--veo-spacing-lg);
    font-size: var(--veo-font-size-md);
    gap: var(--veo-spacing-sm);
  }
  
  // States
  &:disabled,
  &.-disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
  
  &.-icon-only {
    padding: 0;
    width: var(--veo-height-md);
  }
}
</style>
```

### Step 4: Create Types

```typescript
// Button.types.ts
import type { Variant, Size } from '@/constants'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: Size
  disabled?: boolean
  label?: string
  icon?: string
  iconOnly?: boolean
}

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
```

### Step 5: Validate with Playwright

```bash
# Navigate to Storybook
browser_navigate("http://localhost:6006/?path=/story/primitives-button--primary")

# Take screenshot
browser_take_screenshot()

# Compare with Figma screenshot
# ✅ Perfect match — all measurements exact
```

---

## Example 2: Avatar Component with Multiple Variants

### Step 1: Extract from Figma

Multiple variants to extract:
- Size variants: sm (24px), md (32px), lg (38px)
- States: initials, image, placeholder

**Figma Data for Avatar/Medium/Initials**:
```json
{
  "absoluteBoundingBox": { "width": 32, "height": 32 },
  "fills": [
    { "color": "var(--Backgrounds-bg-base, #F8FAFF)" }
  ],
  "strokes": [
    { "color": "var(--Borders-border-default, #E2E8F4)", "strokeWeight": 2 }
  ],
  "cornerRadius": 9999,
  "children": [
    {
      "type": "TEXT",
      "characters": "AB",
      "style": {
        "fontSize": 13,
        "fontWeight": 600,
        "fill": "var(--Text-text-primary, #0D1A36)"
      }
    }
  ]
}
```

### Step 2: Implementation

```vue
<script setup lang="ts">
import { computed } from 'vue'
import type { AvatarProps } from './Avatar.types'

const props = withDefaults(defineProps<AvatarProps>(), {
  size: 'md',
  variant: 'initials',
})

const classList = computed(() => [
  'veo-avatar',
  `-${props.size}`,
  `-${props.variant}`,
])

const initials = computed(() => {
  if (!props.name) return '?'
  return props.name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
})
</script>

<template>
  <div :class="classList">
    <img
      v-if="variant === 'image' && src"
      :src="src"
      :alt="name || 'Avatar'"
      class="veo-avatar__image"
    />
    <span
      v-else-if="variant === 'initials'"
      class="veo-avatar__initials"
    >
      {{ initials }}
    </span>
    <span v-else class="veo-avatar__placeholder">
      <VeoIcon icon="User" />
    </span>
  </div>
</template>

<style lang="scss">
.veo-avatar {
  // Base from Figma: 32×32, circular, with border
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: var(--veo-radius-full); // cornerRadius: 9999
  background-color: var(--veo-bg-base); // fills[0]
  border: 2px solid var(--veo-border-default); // strokes, strokeWeight: 2
  overflow: hidden;
  
  // Size variants from Figma measurements
  &.-sm {
    width: 24px;
    height: 24px;
    border-width: 1px;
  }
  
  &.-md {
    width: 32px;
    height: 32px;
    border-width: 2px;
  }
  
  &.-lg {
    width: 38px;
    height: 38px;
    border-width: 2px;
  }
  
  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  &__initials {
    // From text child in Figma
    color: var(--veo-text-primary);
    font-weight: var(--veo-font-weight-semibold); // 600
    user-select: none;
    
    .veo-avatar.-sm & {
      font-size: 10px; // Scaled from 13px
    }
    
    .veo-avatar.-md & {
      font-size: 13px; // fontSize: 13 from Figma
    }
    
    .veo-avatar.-lg & {
      font-size: 15px; // Scaled from 13px
    }
  }
  
  &__placeholder {
    color: var(--veo-text-muted);
  }
}
</style>
```

**Key Points**:
- Border width extracted exactly: `strokeWeight: 2`
- Initials font size from Figma: `fontSize: 13`
- Background and border colors mapped to tokens
- Sizes scaled proportionally while maintaining design intent

---

## Example 3: Complex Layout — MenuItem with Multiple States

### Step 1: Extract from Figma

**MenuItem has nested structure**:
```json
{
  "name": "MenuItem/Default",
  "layoutMode": "HORIZONTAL",
  "itemSpacing": 12,
  "paddingLeft": 12,
  "paddingRight": 12,
  "paddingTop": 8,
  "paddingBottom": 8,
  "absoluteBoundingBox": { "width": 220, "height": 36 },
  "fills": [{ "color": "transparent" }],
  "cornerRadius": 6,
  "children": [
    {
      "type": "FRAME",
      "name": "Icon",
      "layoutMode": "HORIZONTAL",
      "children": [
        { "type": "VECTOR", "name": "icon", "fills": [{ "color": "var(--Text-text-secondary, #2E4878)" }] }
      ]
    },
    {
      "type": "TEXT",
      "name": "Label",
      "fills": [{ "color": "var(--Text-text-primary, #0D1A36)" }],
      "style": { "fontSize": 14, "fontWeight": 500 }
    },
    {
      "type": "FRAME",
      "name": "Shortcut",
      "layoutMode": "HORIZONTAL",
      "children": [
        {
          "type": "TEXT",
          "characters": "⌘K",
          "fills": [{ "color": "var(--Text-text-muted, #5A6A8A)" }],
          "style": { "fontSize": 12 }
        }
      ]
    }
  ]
}
```

**Hover State**:
```json
{
  "name": "MenuItem/Hover",
  "fills": [{ "color": "var(--Backgrounds-bg-subtle, #F1F5FB)" }]
}
```

### Step 2: Map Structure

| Figma Element | CSS Class | Token Mapping |
|---|---|---|
| Container padding | `.veo-menu-item` padding | `12px 12px 8px 8px` → tokens |
| `itemSpacing: 12` | `gap` | `var(--veo-spacing-sm)` |
| Icon color | `&__icon` color | `var(--veo-text-secondary)` |
| Label fontSize | `&__label` font-size | `var(--veo-font-size-sm)` |
| Shortcut color | `&__shortcut` color | `var(--veo-text-muted)` |
| Hover fill | `&:hover` background | `var(--veo-bg-subtle)` |

### Step 3: Implementation

```vue
<script setup lang="ts">
import { computed } from 'vue'
import type { MenuItemProps } from './MenuItem.types'
import { VeoIcon } from '@/components/primitives/Icon'

const props = withDefaults(defineProps<MenuItemProps>(), {
  disabled: false,
})

const classList = computed(() => [
  'veo-menu-item',
  { '-disabled': props.disabled },
  { '-active': props.active },
])
</script>

<template>
  <button
    :class="classList"
    :disabled="disabled"
    @click="$emit('click')"
  >
    <VeoIcon
      v-if="icon"
      :icon="icon"
      :size="16"
      class="veo-menu-item__icon"
      aria-hidden="true"
    />
    
    <span class="veo-menu-item__label">
      <slot>{{ label }}</slot>
    </span>
    
    <span
      v-if="shortcut"
      class="veo-menu-item__shortcut"
    >
      {{ shortcut }}
    </span>
  </button>
</template>

<style lang="scss">
.veo-menu-item {
  // Container from Figma data
  display: flex;
  align-items: center;
  width: 100%;
  min-width: 220px; // absoluteBoundingBox.width
  height: 36px; // absoluteBoundingBox.height
  padding: 8px 12px; // paddingTop/Bottom, paddingLeft/Right
  gap: var(--veo-spacing-sm); // itemSpacing: 12
  border: none;
  border-radius: var(--veo-radius-sm); // cornerRadius: 6
  background-color: transparent; // fills: transparent
  color: var(--veo-text-primary);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--veo-transition-fast);
  
  @include focus-visible-ring;
  
  // Hover state from Figma/Hover variant
  &:hover:not(:disabled) {
    background-color: var(--veo-bg-subtle);
  }
  
  &__icon {
    flex-shrink: 0;
    color: var(--veo-text-secondary); // icon fills
  }
  
  &__label {
    flex: 1;
    font-size: var(--veo-font-size-sm); // fontSize: 14
    font-weight: var(--veo-font-weight-medium); // fontWeight: 500
    color: var(--veo-text-primary); // label fills
  }
  
  &__shortcut {
    flex-shrink: 0;
    font-size: var(--veo-font-size-xs); // fontSize: 12
    color: var(--veo-text-muted); // shortcut fills
    font-family: var(--veo-font-mono);
  }
  
  &.-active {
    background-color: var(--veo-brand-subtle);
    color: var(--veo-brand-text);
    
    .veo-menu-item__icon {
      color: var(--veo-brand-default);
    }
  }
  
  &:disabled,
  &.-disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
}
</style>
```

**Validation Result**: ✅ Pixel-perfect match with Figma screenshot

---

## Example 4: Extracting Complex Spacing — AvatarStack

This example shows how to extract overlap values from absolute positioning.

### Figma Data Analysis

**AvatarStack/Large (3 avatars, 38px each)**:
```json
{
  "children": [
    {
      "name": "Avatar 1",
      "absoluteBoundingBox": { "x": 0, "width": 38 }
    },
    {
      "name": "Avatar 2",
      "absoluteBoundingBox": { "x": 34, "width": 38 }
    },
    {
      "name": "Avatar 3",
      "absoluteBoundingBox": { "x": 68, "width": 38 }
    }
  ]
}
```

**Calculate Overlap**:
- Avatar 1 starts at x=0, width=38 → ends at 38px
- Avatar 2 starts at x=34 → overlap = 38 - 34 = **4px**
- Avatar 3 starts at x=68 → overlap = 68 - 34 = 34 (same 4px from avatar 2)

### Implementation

```scss
.veo-avatar-stack {
  display: flex;
  align-items: center;
  
  &__item {
    &:not(:first-child) {
      // Large size: 4px overlap from Figma data
      &.-lg {
        margin-left: -4px;
      }
      
      // Medium size: 2px overlap
      &.-md {
        margin-left: -2px;
      }
      
      // Small size: 1px overlap
      &.-sm {
        margin-left: -1px;
      }
    }
  }
}
```

**Key Insight**: Don't guess overlap values — calculate them from actual Figma positions.

---

## Example 5: Typography Mapping

### Figma Text Styles to SCSS Mixins

**Figma Text Style "Heading/Large"**:
```json
{
  "fontFamily": "Montserrat",
  "fontSize": 32,
  "fontWeight": 700,
  "lineHeight": { "value": 40, "unit": "PIXELS" },
  "letterSpacing": { "value": -0.5, "unit": "PIXELS" }
}
```

**Create Typography Mixin**:
```scss
// _typography.scss
@mixin heading-lg {
  font-family: var(--veo-font-display); // Montserrat
  font-size: var(--veo-font-size-3xl); // 32px
  font-weight: var(--veo-font-weight-bold); // 700
  line-height: 1.25; // 40/32
  letter-spacing: -0.015625em; // -0.5px / 32px
}
```

**Use in Components**:
```scss
.veo-modal {
  &__title {
    @include heading-lg;
  }
}
```

---

## Common Extraction Patterns

### Pattern 1: Auto Layout → Flexbox

```
Figma:
layoutMode: HORIZONTAL
itemSpacing: 12
paddingLeft: 16
paddingRight: 16
primaryAxisAlignItems: CENTER

CSS:
display: flex;
flex-direction: row;
gap: var(--veo-spacing-sm); // 12px
padding: 0 var(--veo-spacing-md); // 16px
align-items: center;
```

### Pattern 2: Effects → Box Shadow

```
Figma effect:
{
  "type": "DROP_SHADOW",
  "offset": { "x": 0, "y": 4 },
  "radius": 12,
  "color": { "r": 0, "g": 0, "b": 0, "a": 0.1 }
}

CSS:
box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.1);
// Or use predefined token:
box-shadow: var(--veo-shadow-md);
```

### Pattern 3: Constraints → CSS Position

```
Figma constraints:
horizontal: LEFT_RIGHT (stretch)
vertical: TOP

CSS:
position: absolute;
top: 0;
left: 0;
right: 0;
```

---

## Anti-Pattern Examples

### ❌ Wrong: Guessing Values

```scss
// ❌ Assumed values without checking Figma
.veo-button {
  padding: 10px 15px; // Close, but not exact
  border-radius: 6px; // Should be 8px
  gap: 10px; // Should be 8px
}
```

### ✅ Correct: Extracted Values

```scss
// ✅ Exact values from get_design_context
.veo-button {
  padding: 8px 16px; // From paddingTop/Bottom, paddingLeft/Right
  border-radius: var(--veo-radius-md); // From cornerRadius: 8
  gap: var(--veo-spacing-xs); // From itemSpacing: 8
}
```

### ❌ Wrong: Using Hex Colors

```scss
// ❌ Hardcoded hex from Figma
.veo-card {
  background-color: #FFFFFF;
  border: 1px solid #E2E8F4;
}
```

### ✅ Correct: Using Tokens

```scss
// ✅ Semantic tokens mapped from Figma
.veo-card {
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
}
```

---

These examples demonstrate the complete workflow from Figma extraction to pixel-perfect implementation. The key is: **never guess, always extract**.
