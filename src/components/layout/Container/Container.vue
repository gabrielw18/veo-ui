<script setup lang="ts">
import { computed } from 'vue'

import type { ContainerProps } from './Container.types'

const props = withDefaults(defineProps<ContainerProps>(), {
  fluid:    false,
  maxWidth: 'xl',
  padding:  'none',
})

const classList = computed(() => [
  'veo-container',
  props.fluid && '-fluid',
  !props.fluid && props.maxWidth && `-max-${props.maxWidth}`,
  props.padding && `-pad-${props.padding}`,
].filter(Boolean))
</script>

<template>
  <div :class="classList">
    <slot></slot>
  </div>
</template>

<style lang="scss">
.veo-container {
  width: 100%;
  margin-inline: auto;
  box-sizing: border-box;

  &.-fluid {
    max-width: none;
  }

  &.-max-full {
    max-width: none;
  }

  &.-max-sm {
    max-width: var(--veo-layout-max-width-sm);
  }

  &.-max-md {
    max-width: var(--veo-layout-max-width-md);
  }

  &.-max-lg {
    max-width: var(--veo-layout-max-width-lg);
  }

  &.-max-xl {
    max-width: var(--veo-layout-max-width-xl);
  }

  &.-max-2xl {
    max-width: var(--veo-layout-max-width-2xl);
  }

  &.-pad-none {
    padding-inline: 0;
    padding-block: 0;
  }

  &.-pad-sm {
    padding-inline: var(--veo-space-4);
    padding-block: var(--veo-space-4);
  }

  &.-pad-md {
    padding-inline: var(--veo-space-6);
    padding-block: var(--veo-space-6);
  }

  &.-pad-lg {
    padding-inline: var(--veo-space-8);
    padding-block: var(--veo-space-8);
  }
}
</style>
