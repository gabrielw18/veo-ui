<script setup lang="ts">
import { computed } from 'vue'

// @solar-icons/vue 2.x: `icon` (prop dinâmica, nome runtime) usa o barrel
// `/dynamic`; a seta é fixa no estilo Linear (era o default global do
// pacote na v1, nunca sobrescrito aqui) e vem direto do subpath `/linear`.
import * as SolarIcons from '@solar-icons/vue/dynamic'
import { AltArrowRightIcon as ArrowRight } from '@solar-icons/vue/linear'

import type { MenuItemProps } from './MenuItem.types'
import type { Component } from 'vue'

const props = withDefaults(defineProps<MenuItemProps>(), {
  iconWeight: 'Bold',
  active:     false,
  disabled:   false,
  showArrow:  false,
})

const classList = computed(() => [
  props.active   && '-active',
  props.disabled && '-disabled',
  props.pulseDot && `-pulse-${props.pulseDot}`,
].filter(Boolean))

const iconComponent  = computed(() => props.icon ? (SolarIcons as Record<string, Component>)[`${props.icon}Icon`] : null)
</script>

<template>
  <div
    class="veo-menu-item"
    :class="classList"
    role="menuitem"
    :aria-disabled="disabled || undefined"
    :tabindex="disabled ? -1 : 0"
  >
    <span v-if="active" class="veo-menu-item__bar" aria-hidden="true"></span>

    <div class="veo-menu-item__left">
      <component
        :is="iconComponent"
        v-if="iconComponent"
        :size="20"
        :weight="iconWeight"
        aria-hidden="true"
      />
      <span class="veo-menu-item__label">
        <slot>{{ label }}</slot>
      </span>
    </div>

    <div class="veo-menu-item__right">
      <span
        v-if="pulseDot"
        class="veo-menu-item__pulse"
        aria-hidden="true"
      ></span>
      <span v-if="badge" class="veo-menu-item__count">{{ badge }}</span>
      <component
        :is="ArrowRight"
        v-if="showArrow"
        :size="16"
        class="veo-menu-item__arrow"
        aria-hidden="true"
      />
    </div>
  </div>
</template>

<style lang="scss">
.veo-menu-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  padding: 12px 12px 12px 14px;
  border-radius: var(--veo-radius-sm);
  cursor: pointer;
  color: var(--veo-text-muted);
  transition: background-color var(--veo-transition-fast), color var(--veo-transition-fast);

  &:hover:not(.-disabled) {
    background-color: var(--veo-transparent-blue);
    color: var(--veo-brand-hover);
  }

  &.-active {
    background-color: var(--veo-menu-item-active-bg);
    color: var(--veo-brand-default);
  }

  &.-disabled {
    color: var(--veo-text-disabled);
    pointer-events: none;
    cursor: default;
  }

  @include focus-visible-ring;

  // Left active indicator bar
  &__bar {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 24px;
    background-color: var(--veo-menu-item-active-bar);
    border-radius: 0 var(--veo-radius-md) var(--veo-radius-md) 0;
  }

  &__left {
    display: flex;
    align-items: center;
    gap: 8px;
    min-width: 0;
    flex: 1;
  }

  &__label {
    @include text-body-large-medium;
    white-space: nowrap;
    min-width: 0;
    @include truncate;
  }

  &__right {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  &__arrow {
    flex-shrink: 0;
    transition: transform var(--veo-transition-fast);
  }

  // Arrow points down when item is expanded/active
  &.-active &__arrow {
    transform: rotate(90deg);
  }

  &__pulse {
    width: var(--veo-space-1-5);
    height: var(--veo-space-1-5);
    border-radius: var(--veo-radius-full);
    flex-shrink: 0;
  }

  &__count {
    flex-shrink: 0;
    font-family: var(--veo-font-mono);
    font-size: 11px;
    line-height: 14px;
    padding: 1px 6px;
    border-radius: 10px;
    background: var(--veo-bg-surface-2);
    color: var(--veo-text-secondary);
  }

  &.-pulse-green &__pulse {
    background: var(--veo-status-success);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--veo-status-success) 25%, transparent);
  }

  &.-pulse-amber &__pulse {
    background: var(--veo-status-warning);
  }

  &.-pulse-red &__pulse {
    background: var(--veo-status-error);
  }
}
</style>
