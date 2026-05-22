import type { CarouselAlign, CarouselBreakpoints, CarouselEffect } from '@/composables/useCarousel'

export interface CarouselContext {
  activeIndex: Readonly<{ value: number }>
  slideCount: Readonly<{ value: number }>
  registerSlide: () => number
  unregisterSlide: (index: number) => void
}

export const carouselContextKey = Symbol('veoCarousel') as symbol

export interface CarouselProps {
  modelValue?: number
  loop?: boolean
  align?: CarouselAlign
  slidesToScroll?: number | 'auto'
  containScroll?: false | 'trimSnaps' | 'keepSnaps'
  breakpoints?: CarouselBreakpoints
  dragFree?: boolean
  gap?: string
  showArrows?: boolean
  showDots?: boolean
  autoplay?: boolean
  autoplayDelay?: number
  effect?: CarouselEffect
  ariaLabel?: string
  prevAriaLabel?: string
  nextAriaLabel?: string
}

export interface CarouselEmits {
  (e: 'update:modelValue', value: number): void
  (e: 'change', value: number): void
}

export interface CarouselDotsSlotProps {
  count: number
  activeIndex: number
  scrollTo: (index: number) => void
}
