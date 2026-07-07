<script setup lang="ts">
import { computed } from 'vue'

import type { BadgeProps } from './Badge.types'

const props = withDefaults(defineProps<BadgeProps>(), {
  variant:    'default',
  size:       'md',
  label:      'Badge',
  showBullet: true,
})

const classList = computed(() => [`-${props.variant}`, `-${props.size}`])
</script>

<template>
  <span
    class="veo-badge"
    :class="classList"
  >
    <span
      v-if="showBullet"
      class="veo-badge__bullet"
      aria-hidden="true"
    ></span>
    <span class="veo-badge__label">
      <slot>{{ label }}</slot>
    </span>
  </span>
</template>

<style lang="scss">
.veo-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  padding: 2px 6px;
  border-radius: var(--veo-radius-lg);
  border: 1px solid;
  white-space: nowrap;
  overflow: hidden;

  &__bullet {
    width: 4px;
    height: 4px;
    border-radius: var(--veo-radius-full);
    background-color: currentColor;
    flex-shrink: 0;
  }

  &__label {
    @include text-caption;
  }

  &.-lg &__label {
    @include text-caption-lg;
  }

  &.-sm &__label {
    @include text-caption-small;
  }

  &.-default {
    color:            var(--veo-brand-default);
    border-color:     var(--veo-border-brand);
    background-color: var(--veo-transparent-blue);
  }

  &.-green {
    color:            var(--veo-color-green-500);
    border-color:     var(--veo-color-green-500);
    background-color: var(--veo-transparent-green);
  }

  &.-yellow {
    color:            var(--veo-color-amber-400);
    border-color:     var(--veo-color-amber-400);
    background-color: var(--veo-transparent-amber);
  }

  &.-red {
    color:            var(--veo-color-red-600);
    border-color:     var(--veo-color-red-600);
    background-color: var(--veo-transparent-red);
  }

  &.-purple {
    color:            var(--veo-color-purple-600);
    border-color:     var(--veo-color-purple-600);
    background-color: var(--veo-transparent-purple);
  }

  &.-blue {
    color:            var(--veo-status-info);
    border-color:     var(--veo-status-info);
    background-color: var(--veo-status-info-bg);
  }

  &.-success {
    color:            var(--veo-status-success);
    border-color:     var(--veo-status-success);
    background-color: var(--veo-status-success-bg);
  }

  &.-warning {
    color:            var(--veo-status-warning);
    border-color:     var(--veo-status-warning);
    background-color: var(--veo-status-warning-bg);
  }

  &.-error {
    color:            var(--veo-status-error);
    border-color:     var(--veo-status-error);
    background-color: var(--veo-status-error-bg);
  }

  &.-info {
    color:            var(--veo-status-info);
    border-color:     var(--veo-status-info);
    background-color: var(--veo-status-info-bg);
  }

  &.-neutral {
    color:            var(--veo-text-secondary);
    border-color:     var(--veo-border-strong);
    background-color: var(--veo-bg-surface-2);
  }
}
</style>
