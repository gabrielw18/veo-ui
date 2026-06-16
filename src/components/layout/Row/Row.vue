<script setup lang="ts">
import { computed } from 'vue'

import type { RowProps } from './Row.types'

const props = withDefaults(defineProps<RowProps>(), {
  align: 'stretch',
  gap:   'md',
})

const classList = computed(() => [
  'veo-row',
  props.gap && `-gap-${props.gap}`,
  props.align && `-align-${props.align}`,
].filter(Boolean))
</script>

<template>
  <div :class="classList">
    <slot></slot>
  </div>
</template>

<style lang="scss">
.veo-row {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  width: 100%;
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

  &.-align-start {
    align-items: start;
  }

  &.-align-center {
    align-items: center;
  }

  &.-align-end {
    align-items: end;
  }

  &.-align-stretch {
    align-items: stretch;
  }
}
</style>
