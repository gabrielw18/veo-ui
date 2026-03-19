/**
 * Badge.types.ts
 * Figma: Badge (node 69:312, Size/xxs=11px) + Badge Small (node 24:554, Size/xxxs=9px)
 */

/**
 * Variantes de cor confirmadas no Figma:
 * brand  → Transparents/Blue 500 15 + Borders/border-brand (#2f6fed)
 * green  → Transparents/Green 500 15 + Green/500 (#16a34a)
 * amber  → Transparents/Amber 400 15 + Amber/400 (#fbbf24)
 */
export type BadgeVariant = 'brand' | 'green' | 'amber' | 'red' | 'purple' | 'gray'

/**
 * md → Badge (Size/xxs = 11px)   Figma: Caption style
 * sm → Badge Small (Size/xxxs = 9px) Figma: Caption Small style
 */
export type BadgeSize = 'md' | 'sm'

export interface BadgeProps {
  label?: string
  variant?: BadgeVariant
  size?: BadgeSize
  /** Bullet 2px antes do texto. Figma: Bullet node em badges de status */
  dot?: boolean
  /** Nome Solar Icons (direto ou via ICON_MAP) */
  icon?: string
}
