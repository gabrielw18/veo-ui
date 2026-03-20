import type { IconWeight } from '@/components/primitives/Icon/Icon.types'

export type { IconWeight }

export interface MenuItemProps {
  label:       string
  icon?:       string
  iconWeight?: IconWeight
  active?:     boolean
  disabled?:   boolean
  showArrow?:  boolean
  badge?:          string
  showBadgeBullet?: boolean
}
