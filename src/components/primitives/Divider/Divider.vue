<script setup lang="ts">
import { computed } from 'vue'

import type { DividerProps } from './Divider.types'

const props = defineProps<DividerProps>()

const classList = computed(() => [
  'veo-divider',
  props.vertical && '-vertical',
  props.label    && '-labeled',
].filter(Boolean))
</script>

<template>
  <div :class="classList" role="separator" :aria-orientation="vertical ? 'vertical' : 'horizontal'">
    <span v-if="label && !vertical" class="veo-divider__label">{{ label }}</span>
  </div>
</template>

<style lang="scss">
.veo-divider {
  display: flex;
  align-items: center;
  gap: var(--veo-space-3);
  width: 100%;
  color: var(--veo-text-muted);

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background-color: var(--veo-border-default);
  }

  &:not(.-labeled) {
    &::after { display: none; }
    &::before { flex: none; width: 100%; }
  }

  &__label {
    @include text-caption;
    color: var(--veo-text-muted);
    white-space: nowrap;
    flex-shrink: 0;
  }

  &.-vertical {
    flex-direction: column;
    width: 1px;
    height: 100%;
    align-self: stretch;

    &::before,
    &::after { display: none; }

    background-color: var(--veo-border-default);
  }
}
</style>
