export type CardAccent = 'primary' | 'secondary' | 'tertiary' | 'quaternary'

export type CardVariant = 'default' | 'elevated' | 'glass' | 'outlined'

export interface CardProps {
  title?: string
  caption?: string
  loading?: boolean
  noPadding?: boolean
  transparent?: boolean
  flat?: boolean
  accent?: CardAccent
  variant?: CardVariant
  glowOnHover?: boolean
}

export interface CardEmits {
  (e: 'click'): void
}
