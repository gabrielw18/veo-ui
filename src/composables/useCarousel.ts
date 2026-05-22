import { computed, onMounted, onUnmounted, ref, watch, type Ref } from 'vue'

import Autoplay from 'embla-carousel-autoplay'
import Fade from 'embla-carousel-fade'
import useEmblaCarousel from 'embla-carousel-vue'

import type { EmblaOptionsType, EmblaPluginType } from 'embla-carousel'

export type CarouselEffect = 'slide' | 'fade'
export type CarouselAlign = 'start' | 'center' | 'end'
export type CarouselBreakpoints = NonNullable<EmblaOptionsType['breakpoints']>

export interface UseCarouselOptions {
  loop?: Ref<boolean | undefined> | boolean
  align?: Ref<CarouselAlign | undefined> | CarouselAlign
  slidesToScroll?: Ref<number | 'auto' | undefined> | number | 'auto'
  containScroll?: Ref<false | 'trimSnaps' | 'keepSnaps' | undefined> | false | 'trimSnaps' | 'keepSnaps'
  breakpoints?: Ref<CarouselBreakpoints | undefined> | CarouselBreakpoints
  dragFree?: Ref<boolean | undefined> | boolean
  autoplay?: Ref<boolean | undefined> | boolean
  autoplayDelay?: Ref<number | undefined> | number
  effect?: Ref<CarouselEffect | undefined> | CarouselEffect
  modelValue?: Ref<number | undefined>
  onChange?: (index: number) => void
}

function resolveOption<T>(value: Ref<T | undefined> | T | undefined, fallback: T): T {
  if (value === undefined) return fallback
  if (typeof value === 'object' && value !== null && 'value' in value) {
    return value.value ?? fallback
  }
  return value as T
}

export function useCarousel(options: UseCarouselOptions = {}) {
  const activeIndex = ref(0)
  const slideCount = ref(0)
  const canScrollPrev = ref(false)
  const canScrollNext = ref(false)
  const prefersReducedMotion = ref(false)

  const loop = computed(() => resolveOption(options.loop, false))
  const align = computed(() => resolveOption(options.align, 'start'))
  const slidesToScroll = computed(() => resolveOption(options.slidesToScroll, 1))
  const containScroll = computed(() => resolveOption(options.containScroll, 'trimSnaps'))
  const breakpoints = computed(() => resolveOption(options.breakpoints, undefined as CarouselBreakpoints | undefined))
  const dragFree = computed(() => resolveOption(options.dragFree, false))
  const autoplay = computed(() => resolveOption(options.autoplay, false))
  const autoplayDelay = computed(() => resolveOption(options.autoplayDelay, 4000))
  const effect = computed(() => resolveOption(options.effect, 'slide'))

  const emblaOptions = computed(() => ({
    loop: loop.value,
    align: align.value,
    slidesToScroll: slidesToScroll.value,
    containScroll: containScroll.value,
    dragFree: dragFree.value,
    ...(breakpoints.value ? { breakpoints: breakpoints.value } : {}),
  }))

  const plugins = computed(() => {
    const list: EmblaPluginType[] = []

    if (effect.value === 'fade') {
      list.push(Fade())
    }

    if (autoplay.value && !prefersReducedMotion.value) {
      list.push(Autoplay({ delay: autoplayDelay.value, stopOnInteraction: true }))
    }

    return list
  })

  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, plugins)

  function updateState() {
    const api = emblaApi.value
    if (!api) return

    activeIndex.value = api.selectedScrollSnap()
    slideCount.value = api.scrollSnapList().length
    canScrollPrev.value = api.canScrollPrev()
    canScrollNext.value = api.canScrollNext()
  }

  function scrollPrev() {
    emblaApi.value?.scrollPrev()
  }

  function scrollNext() {
    emblaApi.value?.scrollNext()
  }

  function scrollTo(index: number) {
    emblaApi.value?.scrollTo(index)
  }

  function onSelect() {
    updateState()
    const index = activeIndex.value

    if (options.modelValue) {
      options.modelValue.value = index
    }

    options.onChange?.(index)
  }

  function onReInit() {
    updateState()
  }

  watch(emblaApi, (api, _prev, onCleanup) => {
    if (!api) return

    updateState()
    api.on('select', onSelect)
    api.on('reInit', onReInit)

    onCleanup(() => {
      api.off('select', onSelect)
      api.off('reInit', onReInit)
    })
  })

  watch(
    () => options.modelValue?.value,
    (index) => {
      if (index == null) return
      const api = emblaApi.value
      if (api && api.selectedScrollSnap() !== index) {
        api.scrollTo(index)
      }
    },
  )

  let reducedMotionQuery: MediaQueryList | null = null

  function onReducedMotionChange(event: MediaQueryListEvent) {
    prefersReducedMotion.value = event.matches
    if (event.matches) {
      pauseAutoplay()
    }
  }

  onMounted(() => {
    reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = reducedMotionQuery.matches
    reducedMotionQuery.addEventListener('change', onReducedMotionChange)

    if (autoplay.value && !prefersReducedMotion.value) {
      emblaApi.value?.plugins()?.autoplay?.play()
    }
  })

  onUnmounted(() => {
    reducedMotionQuery?.removeEventListener('change', onReducedMotionChange)
  })

  function pauseAutoplay() {
    emblaApi.value?.plugins()?.autoplay?.stop()
  }

  function resumeAutoplay() {
    if (!prefersReducedMotion.value && autoplay.value) {
      emblaApi.value?.plugins()?.autoplay?.play()
    }
  }

  return {
    emblaRef,
    emblaApi,
    activeIndex,
    slideCount,
    canScrollPrev,
    canScrollNext,
    scrollPrev,
    scrollNext,
    scrollTo,
    pauseAutoplay,
    resumeAutoplay,
    updateState,
    prefersReducedMotion,
  }
}

export type UseCarouselReturn = ReturnType<typeof useCarousel>
