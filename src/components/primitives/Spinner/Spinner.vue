<script setup lang="ts">
import { computed } from 'vue'

import type { SpinnerProps } from './Spinner.types'

const props = withDefaults(defineProps<SpinnerProps>(), {
  size:    'md',
  variant: 'default',
})

const classList = computed(() => [
  'veo-spinner',
  `-${props.size}`,
  `-${props.variant}`,
])
</script>

<template>
  <span
    :class="classList"
    role="status"
    aria-label="Carregando"
  ></span>
</template>

<style lang="scss">
.veo-spinner {
  display: inline-block;
  border-style: solid;
  border-color: currentColor;
  border-right-color: transparent;
  border-radius: var(--veo-radius-full);
  animation-name: veo-spin;
  animation-duration: var(--veo-animation-spin-duration);
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  flex-shrink: 0;
  aspect-ratio: 1;

  &.-sm { width: 14px; border-width: 2px; }
  &.-md { width: 18px; border-width: 2px; }
  &.-lg { width: 24px; border-width: 3px; }

  &.-default { color: var(--veo-brand-default); }
  &.-white   { color: var(--veo-color-white); }
  &.-muted   { color: var(--veo-text-muted); }
  &.-brand   { color: var(--veo-brand-default); }
}

@keyframes veo-spin {
  to { transform: rotate(360deg); }
}
</style>
