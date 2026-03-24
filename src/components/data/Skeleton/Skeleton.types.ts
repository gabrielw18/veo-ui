export type SkeletonVariant = 'text' | 'rect' | 'circle' | 'avatar'

export interface SkeletonProps {
  variant?: SkeletonVariant
  width?: string | number
  height?: string | number
  lines?: number
  animated?: boolean
}
