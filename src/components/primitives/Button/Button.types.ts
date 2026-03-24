import type { Size, Target } from '@/types'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'
export type ButtonSize = Size
export type ButtonType = 'button' | 'submit' | 'reset'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  label?: string
  type?: ButtonType
  leadingIcon?: string
  trailingIcon?: string
  disabled?: boolean
  loading?: boolean
  block?: boolean
  href?: string
  to?: string | Record<string, unknown>
  target?: Target
}

export interface ButtonEmits {
  (e: 'click', event: MouseEvent): void
}
