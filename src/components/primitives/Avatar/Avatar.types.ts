export type AvatarSize = 16 | 20 | 24 | 32 | 38 | 48 | 56 | 64

export interface AvatarProps {
  src?: string
  initials?: string
  size?: AvatarSize
  showStatus?: boolean
}
