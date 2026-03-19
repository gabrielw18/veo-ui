/**
 * @veo/ui — barrel principal
 *
 * Uso:
 *   import { VeoBadge, VeoButton, VeoCard } from '@veo/ui'
 */

// ── Primitivos ───────────────────────────────────
export { default as VeoIcon }        from './src/components/primitives/Icon/Icon.vue'
export { default as VeoSpinner }     from './src/components/primitives/Spinner/Spinner.vue'
export { default as VeoBadge }       from './src/components/primitives/Badge/Badge.vue'
export { default as VeoButton }      from './src/components/primitives/Button/Button.vue'
export { default as VeoInput }       from './src/components/primitives/Input/Input.vue'
export { default as VeoAvatar }      from './src/components/primitives/Avatar/Avatar.vue'
export { default as VeoDivider }     from './src/components/primitives/Divider/Divider.vue'
export { default as VeoMenuSection } from './src/components/primitives/MenuSection/MenuSection.vue'
export { default as VeoSubmenuItem } from './src/components/primitives/SubmenuItem/SubmenuItem.vue'
export { default as VeoMenuItem }    from './src/components/primitives/MenuItem/MenuItem.vue'

// ── Layout ───────────────────────────────────────
export { default as VeoCard }        from './src/components/layout/Card/Card.vue'

// ── Composables ──────────────────────────────────
export { useVeoId } from './src/composables/useId'

// ── Tipos ────────────────────────────────────────
export type { IconProps, IconWeight, IconName }     from './src/components/primitives/Icon/Icon.types'
export type { BadgeProps, BadgeVariant, BadgeSize } from './src/components/primitives/Badge/Badge.types'
export type { ButtonProps, ButtonEmits, ButtonVariant, ButtonSize } from './src/components/primitives/Button/Button.types'
export type { InputProps, InputEmits, InputSize }   from './src/components/primitives/Input/Input.types'
export { ICON_MAP } from './src/components/primitives/Icon/Icon.types'
