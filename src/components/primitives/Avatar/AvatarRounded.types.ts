export type AvatarRoundedSize = 'sm' | 'md' | 'lg'

export interface AvatarRoundedProps {
  src?: string
  initials?: string
  size?: AvatarRoundedSize
  showStatus?: boolean
}
