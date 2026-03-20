import type { IconWeight } from '../Icon/Icon.types'

export type { IconWeight }

export type IconBoxVariant = 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'ghost'

export interface IconBoxProps {
  variant?: IconBoxVariant
  icon?:    string
  weight?:  IconWeight
}
