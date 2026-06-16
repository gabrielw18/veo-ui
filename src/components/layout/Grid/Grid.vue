<script setup lang="ts">
import { computed } from 'vue'

import type { GridProps } from './Grid.types'

const props = withDefaults(defineProps<GridProps>(), {
  as:   'div',
  gap:  'md',
  cols: 1,
  min:  '',
  fit:  false,
})

const classList = computed(() => [
  'veo-grid',
  props.gap && `-gap-${props.gap}`,
].filter(Boolean))

const templateColumns = computed(() =>
  props.min
    ? `repeat(${props.fit ? 'auto-fit' : 'auto-fill'}, minmax(${props.min}, 1fr))`
    : `repeat(${props.cols}, minmax(0, 1fr))`,
)
</script>

<template>
  <component
    :is="as"
    :class="classList"
    :style="{ gridTemplateColumns: templateColumns }"
  >
    <slot></slot>
  </component>
</template>

<style lang="scss">
.veo-grid {
  display: grid;
  min-width: 0;
  box-sizing: border-box;

  &.-gap-none {
    gap: 0;
  }

  &.-gap-2xs {
    gap: var(--veo-space-1);
  }

  &.-gap-xs {
    gap: var(--veo-space-2);
  }

  &.-gap-sm {
    gap: var(--veo-space-3);
  }

  &.-gap-md {
    gap: var(--veo-space-4);
  }

  &.-gap-lg {
    gap: var(--veo-space-6);
  }
}
</style>
