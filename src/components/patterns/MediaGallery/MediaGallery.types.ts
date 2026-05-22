export type MediaGalleryAspectRatio = '1/1' | '4/3' | '16/9'
export type MediaGalleryThumbSize = 'sm' | 'md'

export interface MediaGalleryItem {
  src: string
  alt: string
  thumbnailSrc?: string
}

export interface MediaGalleryProps {
  items: MediaGalleryItem[]
  modelValue?: number
  aspectRatio?: MediaGalleryAspectRatio
  thumbSize?: MediaGalleryThumbSize
  loop?: boolean
  showMainArrows?: boolean
}

export interface MediaGalleryEmits {
  (e: 'update:modelValue', value: number): void
  (e: 'change', value: number): void
}
