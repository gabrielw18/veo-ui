<script setup lang="ts">
import { computed } from 'vue'

import type { ClusterProps } from './Cluster.types'

const props = withDefaults(defineProps<ClusterProps>(), {
  as:      'div',
  gap:     'md',
  align:   'center',
  justify: 'start',
  nowrap:  false,
})

const classList = computed(() => [
  'veo-cluster',
  props.gap && `-gap-${props.gap}`,
  props.align && `-align-${props.align}`,
  props.justify && `-justify-${props.justify}`,
  props.nowrap && '-nowrap',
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
.veo-cluster {
  display: flex;
  flex-wrap: wrap;
  min-width: 0;
  box-sizing: border-box;

  &.-nowrap {
    flex-wrap: nowrap;
  }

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

  &.-align-baseline {
    align-items: baseline;
  }

  &.-justify-start {
    justify-content: flex-start;
  }

  &.-justify-center {
    justify-content: center;
  }

  &.-justify-end {
    justify-content: flex-end;
  }

  &.-justify-between {
    justify-content: space-between;
  }
}
</style>
