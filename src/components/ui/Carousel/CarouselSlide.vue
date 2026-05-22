<script setup lang="ts">
import { computed, inject, onMounted, onUnmounted, ref } from 'vue'

import { carouselContextKey } from './Carousel.types'

import type { CarouselContext } from './Carousel.types'
import type { CarouselSlideProps } from './CarouselSlide.types'

const props = withDefaults(defineProps<CarouselSlideProps>(), {
  size: 'full',
})

const carousel = inject<CarouselContext | null>(carouselContextKey, null)
const slideIndex = ref(0)

onMounted(() => {
  if (carousel) {
    slideIndex.value = carousel.registerSlide()
  }
})

onUnmounted(() => {
  if (carousel) {
    carousel.unregisterSlide(slideIndex.value)
  }
})

const classList = computed(() => [
  'veo-carousel-slide',
  props.size === 'auto' && '-auto',
  props.size === 'full' && '-full',
].filter(Boolean))

const slideLabel = computed(() => {
  const count = carousel?.slideCount.value ?? 0
  if (!count) return undefined
  return `Slide ${slideIndex.value + 1} of ${count}`
})

const isHidden = computed(() => {
  if (!carousel) return undefined
  return carousel.activeIndex.value !== slideIndex.value
})
</script>

<template>
  <div
    :class="classList"
    role="group"
    aria-roledescription="slide"
    :aria-label="slideLabel"
    :aria-hidden="isHidden"
  >
    <slot></slot>
  </div>
</template>

<style lang="scss">
.veo-carousel-slide {
  flex: 0 0 auto;
  min-width: 0;

  &.-full {
    flex: 0 0 100%;
  }

  &.-auto {
    flex: 0 0 auto;
  }
}
</style>
