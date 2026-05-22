<script setup lang="ts">
import { computed, ref, watch } from 'vue'

import { VeoCarousel, VeoCarouselSlide } from '@/components/ui/Carousel'

import type { MediaGalleryEmits, MediaGalleryProps } from './MediaGallery.types'

const props = withDefaults(defineProps<MediaGalleryProps>(), {
  modelValue:     0,
  aspectRatio:    '1/1',
  thumbSize:      'md',
  loop:           false,
  showMainArrows: false,
})

const emit = defineEmits<MediaGalleryEmits>()

const activeIndex = ref(props.modelValue)

watch(
  () => props.modelValue,
  (value) => {
    if (value !== activeIndex.value) {
      activeIndex.value = value
    }
  },
)

function onChange(index: number) {
  emit('update:modelValue', index)
  emit('change', index)
}

const classList = computed(() => [
  'veo-media-gallery',
  props.thumbSize && `-thumb-${props.thumbSize}`,
].filter(Boolean))

const mainStyle = computed(() => ({
  aspectRatio: props.aspectRatio.replace('/', ' / '),
}))

function thumbSrc(item: MediaGalleryProps['items'][number]) {
  return item.thumbnailSrc ?? item.src
}

function selectThumb(index: number) {
  activeIndex.value = index
  onChange(index)
}
</script>

<template>
  <div
    class="veo-media-gallery"
    :class="classList"
  >
    <VeoCarousel
      v-model="activeIndex"
      class="veo-media-gallery__main"
      :loop="loop"
      :show-arrows="showMainArrows"
      :show-dots="false"
      gap="0"
      aria-label="Media gallery"
      @change="onChange"
    >
      <VeoCarouselSlide
        v-for="(item, index) in items"
        :key="`main-${index}-${item.src}`"
      >
        <div
          class="veo-media-gallery__main-frame"
          :style="mainStyle"
        >
          <img
            :src="item.src"
            :alt="item.alt"
            class="veo-media-gallery__main-img"
          />
        </div>
      </VeoCarouselSlide>
    </VeoCarousel>

    <VeoCarousel
      v-if="items.length > 1"
      v-model="activeIndex"
      class="veo-media-gallery__thumbs"
      :loop="false"
      :show-arrows="false"
      :show-dots="false"
      drag-free
      align="start"
      gap="var(--veo-space-2)"
      aria-label="Media gallery thumbnails"
      @change="onChange"
    >
      <VeoCarouselSlide
        v-for="(item, index) in items"
        :key="`thumb-${index}-${item.src}`"
        size="auto"
      >
        <button
          type="button"
          class="veo-media-gallery__thumb"
          :class="{ '-active': activeIndex === index }"
          :aria-label="`View ${item.alt}`"
          :aria-current="activeIndex === index ? 'true' : undefined"
          @click="selectThumb(index)"
        >
          <img
            :src="thumbSrc(item)"
            :alt="item.alt"
            class="veo-media-gallery__thumb-img"
          />
        </button>
      </VeoCarouselSlide>
    </VeoCarousel>
  </div>
</template>

<style lang="scss">
.veo-media-gallery {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-3);
  width: 100%;

  &__main-frame {
    width: 100%;
    background-color: var(--veo-bg-base);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-md);
    overflow: hidden;
  }

  &__main-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__thumbs {
    .veo-carousel__viewport {
      border-radius: var(--veo-radius-sm);
    }
  }

  &__thumb {
    display: block;
    padding: 0;
    border: 2px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    overflow: hidden;
    background: var(--veo-bg-surface);
    cursor: pointer;
    transition:
      border-color var(--veo-transition-fast),
      box-shadow var(--veo-transition-fast);

    @include focus-visible-ring;

    &.-active {
      border-color: var(--veo-brand-default);
      box-shadow: 0 0 0 2px rgba(47, 111, 237, 0.2);
    }
  }

  &__thumb-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &.-thumb-sm &__thumb {
    width: calc(var(--veo-space-12) + var(--veo-space-2));
    height: calc(var(--veo-space-12) + var(--veo-space-2));
  }

  &.-thumb-md &__thumb {
    width: calc(var(--veo-space-16) + var(--veo-space-2));
    height: calc(var(--veo-space-16) + var(--veo-space-2));
  }
}
</style>
