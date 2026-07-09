<script setup lang="ts">
import { computed, useSlots } from 'vue'

import { VeoTableToolbar } from '@/components/patterns/TableToolbar'

import type { TableSectionProps } from './TableSection.types'

const props = withDefaults(defineProps<TableSectionProps>(), {
  gap: 'md',
  selectedCount: 0,
  titleTag: 'h2',
})

const slots = useSlots()

const classList = computed(() => [
  'veo-table-section',
  `-gap-${props.gap}`,
])

const showHeader = computed(() =>
  Boolean(props.title || props.subtitle || props.eyebrow || slots.title || slots.subtitle || slots.actions),
)

const showToolbar = computed(() =>
  Boolean(slots.filters || slots['filter-actions'] || slots['bulk-actions']),
)
</script>

<template>
  <section :class="classList">
    <header
      v-if="showHeader"
      class="veo-table-section__header"
    >
      <div class="veo-table-section__heading">
        <p
          v-if="eyebrow"
          class="veo-table-section__eyebrow"
        >
          {{ eyebrow }}
        </p>
        <component
          :is="titleTag"
          v-if="title || $slots.title"
          class="veo-table-section__title"
        >
          <slot name="title">{{ title }}</slot>
        </component>
        <p
          v-if="subtitle || $slots.subtitle"
          class="veo-table-section__subtitle"
        >
          <slot name="subtitle">{{ subtitle }}</slot>
        </p>
      </div>
      <div
        v-if="$slots.actions"
        class="veo-table-section__actions"
      >
        <slot name="actions"></slot>
      </div>
    </header>

    <VeoTableToolbar
      v-if="showToolbar"
      class="veo-table-section__toolbar"
      :selected-count="selectedCount"
    >
      <template
        v-if="$slots.filters"
        #filters
      >
        <slot name="filters"></slot>
      </template>
      <template
        v-if="$slots['filter-actions']"
        #actions
      >
        <slot name="filter-actions"></slot>
      </template>
      <template
        v-if="$slots['bulk-actions']"
        #bulk-actions
      >
        <slot name="bulk-actions"></slot>
      </template>
    </VeoTableToolbar>

    <div class="veo-table-section__body">
      <slot></slot>
    </div>

    <footer
      v-if="$slots.footer"
      class="veo-table-section__footer"
    >
      <slot name="footer"></slot>
    </footer>
  </section>
</template>

<style lang="scss">
.veo-table-section {
  display: flex;
  flex-direction: column;

  &.-gap-sm { gap: var(--veo-space-3); }
  &.-gap-md { gap: var(--veo-space-4); }
  &.-gap-lg { gap: var(--veo-space-6); }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--veo-space-4);
  }

  &__heading {
    min-width: 0;
    flex: 1;
  }

  &__eyebrow {
    margin: 0 0 var(--veo-space-2);
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xxxs);
    font-weight: var(--veo-font-weight-regular);
    letter-spacing: var(--veo-letter-spacing-xl);
    text-transform: uppercase;
    color: var(--veo-text-muted);
  }

  &__title {
    @include text-heading-h5;
    margin: 0;
    color: var(--veo-text-primary);
  }

  &__subtitle {
    margin: var(--veo-space-1) 0 0;
    font-size: var(--veo-font-size-sm);
    font-weight: var(--veo-font-weight-light);
    line-height: var(--veo-line-height-md);
    color: var(--veo-text-muted);
  }

  &__actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--veo-space-2-5);
    flex-shrink: 0;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: var(--veo-space-3);
  }
}
</style>
