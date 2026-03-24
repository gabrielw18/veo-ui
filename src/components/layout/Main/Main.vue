<script setup lang="ts">
import { computed } from 'vue'

import type { MainProps } from './Main.types'

const props = withDefaults(defineProps<MainProps>(), {
  background: 'none',
  scrollable: false,
})

const classList = computed(() => [
  'veo-main',
  props.background !== 'none' && `-bg-${props.background}`,
  props.scrollable && '-scrollable',
].filter(Boolean))
</script>

<template>
  <main
    :class="classList"
    :aria-labelledby="props.labelledBy"
  >
    <slot></slot>
  </main>
</template>

<style lang="scss">
.veo-main {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;

  &.-bg-base {
    background-color: var(--veo-bg-base);
  }

  &.-bg-surface {
    background-color: var(--veo-bg-surface);
  }

  &.-scrollable {
    overflow-y: auto;
    @include custom-scrollbar;
  }
}
</style>
