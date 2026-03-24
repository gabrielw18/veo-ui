<script setup lang="ts">
import { computed } from 'vue'

import type { TopbarProps } from './Topbar.types'

const props = withDefaults(defineProps<TopbarProps>(), {
  showBorder: true,
})

const classList = computed(() => [
  props.showBorder && '-bordered',
].filter(Boolean))
</script>

<template>
  <header class="veo-topbar" :class="classList">
    <div class="veo-topbar__leading">
      <slot name="leading">
        <span v-if="title" class="veo-topbar__title">{{ title }}</span>
      </slot>
    </div>

    <div class="veo-topbar__center">
      <slot></slot>
    </div>

    <div class="veo-topbar__trailing">
      <slot name="trailing"></slot>
    </div>
  </header>
</template>

<style lang="scss">
.veo-topbar {
  display: flex;
  align-items: center;
  height: var(--veo-space-16);
  background-color: var(--veo-bg-overlay);
  padding: 0 var(--veo-space-6);
  gap: var(--veo-space-4);
  flex-shrink: 0;

  &.-bordered {
    border-bottom: 1px solid var(--veo-border-default);
  }

  &__leading {
    display: flex;
    align-items: center;
    gap: var(--veo-space-3);
    flex-shrink: 0;
  }

  &__title {
    font-family: var(--veo-font-display);
    font-size: var(--veo-font-size-md);
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-primary);
    white-space: nowrap;
  }

  &__center {
    flex: 1;
    display: flex;
    align-items: center;
    min-width: 0;
  }

  &__trailing {
    display: flex;
    align-items: center;
    gap: var(--veo-space-2);
    flex-shrink: 0;
  }
}
</style>
