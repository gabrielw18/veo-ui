<script setup lang="ts">
import { computed } from 'vue'

import type { StackProps } from './Stack.types'

const props = withDefaults(defineProps<StackProps>(), {
  as:    'div',
  gap:   'md',
  align: 'stretch',
})

const classList = computed(() => [
  'veo-stack',
  props.gap && `-gap-${props.gap}`,
  props.align && `-align-${props.align}`,
].filter(Boolean))
</script>

<template>
  <component
    :is="as"
    :class="classList"
  >
    <slot></slot>
  </component>
</template>

<style lang="scss">
.veo-stack {
  display: flex;
  flex-direction: column;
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

  &.-align-start {
    align-items: flex-start;
  }

  &.-align-center {
    align-items: center;
  }

  &.-align-end {
    align-items: flex-end;
  }

  &.-align-stretch {
    align-items: stretch;
  }
}
</style>
