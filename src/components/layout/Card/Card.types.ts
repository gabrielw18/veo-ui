export interface CardProps {
  title?: string
  caption?: string
  loading?: boolean
  noPadding?: boolean
  transparent?: boolean
  flat?: boolean
}

export interface CardEmits {
  (e: 'click'): void
}
