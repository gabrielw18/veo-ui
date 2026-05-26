export interface BannerSlide {
  id: string | number
  title?: string
  description?: string
  backgroundColor?: string
  backgroundImage?: string
}

export type BannerTextAlign = 'left' | 'center' | 'right' | 'none'

export interface BannerProps {
  slides: BannerSlide[]
  textAlign?: BannerTextAlign
  height?: string
  autoplay?: boolean
  autoplayDelay?: number
  loop?: boolean
  showArrows?: boolean
  showDots?: boolean
}

export interface BannerEmits {
  (e: 'change', index: number): void
  (e: 'slide-click', slide: BannerSlide, index: number): void
}
