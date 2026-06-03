import type { Size } from '@/types'

export type IconButtonVariant = 'ghost' | 'subtle' | 'outline'

export type IconButtonDot = boolean | 'brand' | 'amber' | 'red' | 'green'

export type IconButtonSize = Extract<Size, 'sm' | 'md' | 'lg'>

export interface IconButtonProps {
  icon: string
  variant?: IconButtonVariant
  size?: IconButtonSize
  disabled?: boolean
  dot?: IconButtonDot
  /** Accessible name for the icon-only button */
  accessibilityLabel: string
  type?: 'button' | 'submit' | 'reset'
}
