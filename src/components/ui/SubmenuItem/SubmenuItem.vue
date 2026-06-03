<script setup lang="ts">
import { computed } from 'vue'

import type { SubmenuItemProps } from './SubmenuItem.types'

const props = withDefaults(defineProps<SubmenuItemProps>(), {
  active:   false,
  disabled: false,
  bullet:   true,
})

const classList = computed(() => [
  props.active   && '-active',
  props.disabled && '-disabled',
].filter(Boolean))
</script>

<template>
  <div
    class="veo-submenu-item"
    :class="classList"
    role="menuitem"
    :aria-disabled="disabled || undefined"
    :tabindex="disabled ? -1 : 0"
  >
    <div class="veo-submenu-item__content">
      <span
        v-if="bullet"
        class="veo-submenu-item__bullet"
        aria-hidden="true"
      ></span>
      <span class="veo-submenu-item__label">
        <slot>{{ label }}</slot>
      </span>
    </div>
  </div>
</template>

<style lang="scss">
.veo-submenu-item {
  display: flex;
  flex-direction: column;
  height: 32px;
  justify-content: center;
  padding-left: 28px;
  border-radius: var(--veo-radius-sm);
  width: 100%;
  min-width: 220px;
  cursor: pointer;
  color: var(--veo-text-muted);
  transition: color var(--veo-transition-fast);

  &__content {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 8px;
    border-radius: var(--veo-radius-sm);
    transition: background-color var(--veo-transition-fast);
  }

  &:hover:not(.-disabled) {
    color: var(--veo-brand-default);

    .veo-submenu-item__content {
      background-color: var(--veo-transparent-blue);
    }
  }

  &.-active {
    color: var(--veo-brand-default);

    .veo-submenu-item__content {
      background-color: var(--veo-transparent-blue);
    }
  }

  &.-disabled {
    color: var(--veo-text-disabled);
    pointer-events: none;
    cursor: default;
  }

  @include focus-visible-ring;

  &__bullet {
    width: 2px;
    height: 2px;
    border-radius: var(--veo-radius-full);
    background-color: currentColor;
    flex-shrink: 0;
  }

  &__label {
    @include text-body-medium;
    white-space: nowrap;
  }
}
</style>
