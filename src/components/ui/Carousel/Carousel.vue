<script setup lang="ts">
import { computed, provide, ref, toRef, watch } from 'vue'

import { VeoButton } from '@/components/primitives/Button'
import { useCarousel } from '@/composables/useCarousel'

import { carouselContextKey } from './Carousel.types'

import type { CarouselDotsSlotProps, CarouselEmits, CarouselProps } from './Carousel.types'

const props = withDefaults(defineProps<CarouselProps>(), {
  modelValue:     0,
  loop:           false,
  align:          'start',
  slidesToScroll: 1,
  containScroll:  'trimSnaps',
  dragFree:       false,
  gap:            'var(--veo-space-4)',
  showArrows:     true,
  showDots:       false,
  autoplay:       false,
  autoplayDelay:  4000,
  effect:         'slide',
  ariaLabel:      'Carousel',
  prevAriaLabel:  'Previous slide',
  nextAriaLabel:  'Next slide',
})

const emit = defineEmits<CarouselEmits>()

defineSlots<{
  default?: () => unknown
  prev?: () => unknown
  next?: () => unknown
  dots?: (props: CarouselDotsSlotProps) => unknown
}>()

const model = ref(props.modelValue)

watch(
  () => props.modelValue,
  (value) => {
    if (value !== model.value) {
      model.value = value
    }
  },
)

const {
  emblaRef,
  activeIndex,
  slideCount,
  canScrollPrev,
  canScrollNext,
  scrollPrev,
  scrollNext,
  scrollTo,
  pauseAutoplay,
  resumeAutoplay,
} = useCarousel({
  loop:           toRef(props, 'loop'),
  align:          toRef(props, 'align'),
  slidesToScroll: toRef(props, 'slidesToScroll'),
  containScroll:  toRef(props, 'containScroll'),
  breakpoints:    toRef(props, 'breakpoints'),
  dragFree:       toRef(props, 'dragFree'),
  autoplay:       toRef(props, 'autoplay'),
  autoplayDelay:  toRef(props, 'autoplayDelay'),
  effect:         toRef(props, 'effect'),
  modelValue:     model,
  onChange:       (index) => {
    emit('update:modelValue', index)
    emit('change', index)
  },
})

const registeredSlides = ref(0)

function registerSlide() {
  const index = registeredSlides.value
  registeredSlides.value += 1
  return index
}

function unregisterSlide() {
  registeredSlides.value = Math.max(0, registeredSlides.value - 1)
}

provide(carouselContextKey, {
  activeIndex,
  slideCount,
  registerSlide,
  unregisterSlide,
})

const classList = computed(() => [
  'veo-carousel',
  props.effect === 'fade' && '-fade',
  props.showArrows && '-has-arrows',
  props.showDots && '-has-dots',
].filter(Boolean))

const containerStyle = computed(() => ({
  '--veo-carousel-gap': props.gap,
} as Record<string, string>))

const liveMessage = computed(() => {
  if (!slideCount.value) return ''
  return `Slide ${activeIndex.value + 1} of ${slideCount.value}`
})

const dotsProps = computed<CarouselDotsSlotProps>(() => ({
  count:       slideCount.value,
  activeIndex: activeIndex.value,
  scrollTo,
}))

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    scrollPrev()
  }
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    scrollNext()
  }
}

function onPrevClick() {
  scrollPrev()
}

function onNextClick() {
  scrollNext()
}

function onPointerEnter() {
  pauseAutoplay()
}

function onPointerLeave() {
  resumeAutoplay()
}

function onFocusIn() {
  pauseAutoplay()
}

function onFocusOut(event: FocusEvent) {
  const root = event.currentTarget as HTMLElement | null
  if (root?.contains(event.relatedTarget as Node)) return
  resumeAutoplay()
}
</script>

<template>
  <div
    class="veo-carousel"
    :class="classList"
    role="region"
    aria-roledescription="carousel"
    :aria-label="ariaLabel"
    tabindex="0"
    @keydown="onKeydown"
    @mouseenter="onPointerEnter"
    @mouseleave="onPointerLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <span class="veo-carousel__live" aria-live="polite">{{ liveMessage }}</span>

    <div
      ref="emblaRef"
      class="veo-carousel__viewport"
    >
      <div
        class="veo-carousel__container"
        :style="containerStyle"
      >
        <slot></slot>
      </div>
    </div>

    <div
      v-if="showArrows"
      class="veo-carousel__arrows"
    >
      <slot name="prev">
        <VeoButton
          class="veo-carousel__arrow -prev"
          variant="ghost"
          size="sm"
          leading-icon="AltArrowLeft"
          :disabled="!canScrollPrev"
          :aria-label="prevAriaLabel"
          @click="onPrevClick"
        />
      </slot>

      <slot name="next">
        <VeoButton
          class="veo-carousel__arrow -next"
          variant="ghost"
          size="sm"
          leading-icon="AltArrowRight"
          :disabled="!canScrollNext"
          :aria-label="nextAriaLabel"
          @click="onNextClick"
        />
      </slot>
    </div>

    <div
      v-if="showDots && slideCount > 1"
      class="veo-carousel__dots-wrap"
    >
      <slot name="dots" v-bind="dotsProps">
        <div
          class="veo-carousel__dots"
          role="tablist"
          :aria-label="`${ariaLabel} pagination`"
        >
          <button
            v-for="index in slideCount"
            :key="index"
            type="button"
            class="veo-carousel__dot"
            :class="{ '-active': activeIndex === index - 1 }"
            role="tab"
            :aria-selected="activeIndex === index - 1"
            :aria-label="`Go to slide ${index}`"
            @click="scrollTo(index - 1)"
          ></button>
        </div>
      </slot>
    </div>
  </div>
</template>

<style lang="scss">
.veo-carousel {
  position: relative;
  width: 100%;

  &__live {
    @include sr-only;
  }

  &__viewport {
    overflow: hidden;
    border-radius: var(--veo-radius-md);
  }

  &__container {
    display: flex;
    touch-action: pan-y pinch-zoom;
    gap: var(--veo-carousel-gap, var(--veo-space-4));
  }

  &.-fade &__container {
    gap: 0;
  }

  &__arrows {
    pointer-events: none;
  }

  &__arrow {
    pointer-events: auto;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1;
    background-color: var(--veo-bg-surface) !important;
    border: 1px solid var(--veo-border-default) !important;
    box-shadow: var(--veo-shadow-sm);

    &.-prev {
      left: var(--veo-space-2);
    }

    &.-next {
      right: var(--veo-space-2);
    }
  }

  &__dots-wrap {
    display: flex;
    justify-content: center;
    margin-top: var(--veo-space-3);
  }

  &__dots {
    display: flex;
    align-items: center;
    gap: var(--veo-space-2);
  }

  &__dot {
    width: var(--veo-space-2);
    height: var(--veo-space-2);
    padding: 0;
    border: none;
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-border-strong);
    cursor: pointer;
    transition: background-color var(--veo-transition-fast), transform var(--veo-transition-fast);

    @include focus-visible-ring;

    &.-active {
      background-color: var(--veo-brand-default);
      transform: scale(1.15);
    }
  }

  &.-has-dots.-has-arrows &__dots-wrap {
    position: absolute;
    left: 0;
    right: 0;
    bottom: var(--veo-space-3);
    margin-top: 0;
    z-index: 1;
  }
}
</style>
