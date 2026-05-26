<script setup lang="ts">
import { computed, ref } from 'vue'

import { VeoCarousel, VeoCarouselSlide } from '@/components/ui/Carousel'

import type { BannerEmits, BannerProps } from './Banner.types'

const props = withDefaults(defineProps<BannerProps>(), {
  textAlign: 'none',
  height: '400px',
  autoplay: true,
  autoplayDelay: 5000,
  loop: true,
  showArrows: true,
  showDots: true,
})

const emit = defineEmits<BannerEmits>()

const currentIndex = ref(0)

function handleChange(index: number) {
  currentIndex.value = index
  emit('change', index)
}

function handleSlideClick(slide: typeof props.slides[0]) {
  emit('slide-click', slide, currentIndex.value)
}

const containerStyle = computed(() => {
  const base = {
    display: 'flex',
    padding: 'var(--veo-space-8)',
  }

  switch (props.textAlign) {
    case 'left':
      return {
        ...base,
        alignItems: 'center',
        justifyContent: 'flex-start',
        textAlign: 'left',
        paddingLeft: 'var(--veo-space-12)',
        paddingRight: 'var(--veo-space-12)',
      }
    case 'right':
      return {
        ...base,
        alignItems: 'center',
        justifyContent: 'flex-end',
        textAlign: 'right',
        paddingLeft: 'var(--veo-space-12)',
        paddingRight: 'var(--veo-space-12)',
      }
    case 'center':
      return {
        ...base,
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }
    case 'none':
    default:
      return {}
  }
})

const contentMaxWidth = computed(() => {
  return props.textAlign === 'center' ? '800px' : '600px'
})
</script>

<template>
  <VeoCarousel
    :loop="loop"
    :autoplay="autoplay"
    :autoplay-delay="autoplayDelay"
    :show-arrows="showArrows"
    :show-dots="showDots"
    aria-label="Banner carousel"
    @change="handleChange"
  >
    <VeoCarouselSlide
      v-for="slide in slides"
      :key="slide.id"
    >
      <div
        class="veo-banner__slide"
        :style="{
          backgroundColor: slide.backgroundColor,
          backgroundImage: slide.backgroundImage ? `url(${slide.backgroundImage})` : undefined,
          height,
          color: '#FFFFFF',
          ...containerStyle,
        }"
        @click="handleSlideClick(slide)"
      >
        <div
          v-if="textAlign !== 'none' && (slide.title || slide.description)"
          :style="{ maxWidth: contentMaxWidth }"
        >
          <h2
            v-if="slide.title"
            class="veo-banner__title"
          >
            {{ slide.title }}
          </h2>
          <p
            v-if="slide.description"
            class="veo-banner__description"
          >
            {{ slide.description }}
          </p>
        </div>
      </div>
    </VeoCarouselSlide>
  </VeoCarousel>
</template>

<style lang="scss">
.veo-banner {
  &__slide {
    background-size: cover;
    background-position: center;
    cursor: pointer;
  }

  &__title {
    @include text-heading-h1;
    margin: 0 0 var(--veo-space-4);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  &__description {
    @include text-body-large;
    margin: 0;
    opacity: 0.95;
  }
}
</style>
