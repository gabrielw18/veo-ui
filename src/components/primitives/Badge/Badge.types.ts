export type BadgeVariant =
  | 'default'
  | 'green'
  | 'yellow'
  | 'red'
  | 'purple'
  | 'blue'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'neutral'

export type BadgeSize = 'lg' | 'md' | 'sm'

export interface BadgeProps {
  variant?: BadgeVariant
  size?: BadgeSize
  label?: string
  showBullet?: boolean
}
