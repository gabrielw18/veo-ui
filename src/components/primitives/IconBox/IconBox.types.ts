import type { IconWeight } from '../Icon/Icon.types'

export type { IconWeight }

export type IconBoxVariant = 'blue' | 'green' | 'amber' | 'red' | 'purple' | 'ghost'

export type IconBoxGradient = 'primary' | 'secondary' | 'tertiary' | 'quaternary'

export interface IconBoxProps {
  variant?: IconBoxVariant
  icon?:    string
  weight?:  IconWeight
  /** Quando definido, substitui o preenchimento sólido do `variant` por um gradiente semântico. */
  gradient?: IconBoxGradient
}
