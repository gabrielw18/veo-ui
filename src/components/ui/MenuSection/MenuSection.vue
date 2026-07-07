<script setup lang="ts">
import type { MenuSectionProps } from './MenuSection.types'

defineProps<MenuSectionProps>()
</script>

<template>
  <div class="veo-menu-section">
    <span class="veo-menu-section__label">
      <slot>{{ label }}</slot>
    </span>
  </div>
</template>

<style lang="scss">
.veo-menu-section {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 12px 0 2px 12px;

  &__label {
    @include text-caption;
    display: block;
    color: var(--veo-text-disabled);
    text-transform: uppercase;
  }
}
</style>
