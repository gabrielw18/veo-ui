import type { AvatarRoundedSize } from './AvatarRounded.types'

export interface AvatarStackItem {
  src?: string
  initials?: string
}

export type AvatarStackSize = AvatarRoundedSize

export interface AvatarStackProps {
  avatars: AvatarStackItem[]
  size?: AvatarStackSize
}
