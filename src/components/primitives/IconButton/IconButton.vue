<script setup lang="ts">
import { computed } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'
import { Size } from '@/constants'

import type { IconButtonProps } from './IconButton.types'

const props = withDefaults(defineProps<IconButtonProps>(), {
  variant: 'outline',
  size:    Size.Md,
  type:    'button',
  disabled: false,
})

const classList = computed(() => [
  `-${props.variant}`,
  `-${props.size}`,
  props.disabled && '-disabled',
  props.dot && '-has-dot',
  props.dot === true && '-dot-default',
  typeof props.dot === 'string' && `-dot-${props.dot}`,
].filter(Boolean))

const iconSize = computed(() => {
  if (props.size === Size.Sm) return 16
  if (props.size === Size.Lg) return 20
  return 18
})
</script>

<template>
  <button
    class="veo-icon-button"
    :class="classList"
    :type="type"
    :disabled="disabled"
    :aria-label="accessibilityLabel"
  >
    <VeoIcon :icon="icon" :size="iconSize" aria-hidden="true" />
    <span
      v-if="dot"
      class="veo-icon-button__dot"
      aria-hidden="true"
    ></span>
  </button>
</template>

<style lang="scss">
.veo-icon-button {
  position: relative;
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  border-radius: var(--veo-radius-md);
  color: var(--veo-text-secondary);
  cursor: pointer;
  transition:
    background-color var(--veo-transition-fast),
    border-color var(--veo-transition-fast),
    color var(--veo-transition-fast);

  @include focus-visible-ring;

  &.-sm {
    width: var(--veo-space-8);
    height: var(--veo-space-8);
  }

  &.-md {
    width: calc(var(--veo-space-3-5) + var(--veo-space-6));
    height: calc(var(--veo-space-3-5) + var(--veo-space-6));
  }

  &.-lg {
    width: var(--veo-space-10);
    height: var(--veo-space-10);
  }

  &.-ghost {
    background: transparent;
    border: 1px solid transparent;

    &:hover:not(.-disabled) {
      background: var(--veo-bg-surface-2);
      color: var(--veo-text-primary);
    }
  }

  &.-subtle {
    background: var(--veo-bg-surface);
    border: 1px solid transparent;

    &:hover:not(.-disabled) {
      background: var(--veo-bg-surface-2);
      color: var(--veo-text-primary);
    }
  }

  &.-outline {
    background: var(--veo-bg-surface);
    border: 1px solid var(--veo-border-default);

    &:hover:not(.-disabled) {
      background: var(--veo-bg-surface-2);
      border-color: var(--veo-border-strong);
      color: var(--veo-text-primary);
    }
  }

  &.-disabled {
    opacity: 0.4;
    pointer-events: none;
    cursor: default;
  }

  &__dot {
    position: absolute;
    top: var(--veo-space-1-5);
    right: var(--veo-space-1-5);
    width: var(--veo-space-1-5);
    height: var(--veo-space-1-5);
    border-radius: var(--veo-radius-full);
    border: 2px solid var(--veo-bg-overlay);
  }

  &.-dot-default &__dot,
  &.-dot-brand &__dot {
    background: var(--veo-brand-default);
  }

  &.-dot-amber &__dot {
    background: var(--veo-status-warning);
  }

  &.-dot-red &__dot {
    background: var(--veo-status-error);
  }

  &.-dot-green &__dot {
    background: var(--veo-status-success);
  }
}
</style>
