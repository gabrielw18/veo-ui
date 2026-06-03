<script setup lang="ts">
import { computed, resolveComponent } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'

import type { BreadcrumbItem, BreadcrumbProps } from './Breadcrumb.types'

withDefaults(defineProps<BreadcrumbProps>(), {
  separator: '/',
})

const RouterLink = resolveComponent('RouterLink')

function itemTag(item: BreadcrumbItem) {
  if (item.to) return RouterLink
  if (item.href) return 'a'
  return 'span'
}

function itemAttrs(item: BreadcrumbItem, isLast: boolean) {
  if (item.to) return { to: item.to }
  if (item.href) return { href: item.href }
  return isLast ? { 'aria-current': 'page' as const } : {}
}

const classList = computed(() => ['veo-breadcrumb'])
</script>

<template>
  <nav :class="classList" aria-label="Breadcrumb">
    <ol class="veo-breadcrumb__list">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="veo-breadcrumb__item"
      >
        <component
          :is="itemTag(item)"
          v-bind="itemAttrs(item, index === items.length - 1)"
          class="veo-breadcrumb__link"
          :class="{ '-current': index === items.length - 1 && !item.to && !item.href }"
        >
          {{ item.label }}
        </component>
        <VeoIcon
          v-if="index < items.length - 1"
          icon="AltArrowRight"
          :size="12"
          class="veo-breadcrumb__sep"
          aria-hidden="true"
        />
      </li>
    </ol>
  </nav>
</template>

<style lang="scss">
.veo-breadcrumb {
  &__list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--veo-space-1-5);
    list-style: none;
    margin: 0;
    padding: 0;
  }

  &__item {
    display: inline-flex;
    align-items: center;
    gap: var(--veo-space-1-5);
    min-width: 0;
  }

  &__link {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    font-weight: var(--veo-font-weight-medium);
    letter-spacing: var(--veo-letter-spacing-lg);
    text-transform: uppercase;
    color: var(--veo-text-muted);
    text-decoration: none;
    white-space: nowrap;
    transition: color var(--veo-transition-fast);

    &:hover:not(.-current) {
      color: var(--veo-text-secondary);
    }

    &.-current {
      color: var(--veo-text-primary);
      font-weight: var(--veo-font-weight-semibold);
    }
  }

  &__sep {
    flex-shrink: 0;
    color: var(--veo-text-disabled);
    opacity: 0.6;
  }
}
</style>
