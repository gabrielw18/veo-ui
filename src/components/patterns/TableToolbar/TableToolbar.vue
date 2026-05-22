<script setup lang="ts">
import { computed } from 'vue'

import type { TableToolbarProps } from './TableToolbar.types'

const props = withDefaults(defineProps<TableToolbarProps>(), {
  selectedCount: 0,
})

const showBulkBar = computed(() => props.selectedCount > 0)
</script>

<template>
  <div class="veo-table-toolbar">
    <div class="veo-table-toolbar__main">
      <div
        v-if="$slots.leading"
        class="veo-table-toolbar__leading"
      >
        <slot name="leading"></slot>
      </div>

      <div
        v-if="$slots.filters"
        class="veo-table-toolbar__filters"
      >
        <slot name="filters"></slot>
      </div>

      <div
        v-if="$slots.actions"
        class="veo-table-toolbar__actions"
      >
        <slot name="actions"></slot>
      </div>
    </div>

    <div
      v-if="showBulkBar && $slots['bulk-actions']"
      class="veo-table-toolbar__bulk"
    >
      <span class="veo-table-toolbar__count">
        {{ selectedCount }} selected
      </span>
      <div class="veo-table-toolbar__bulk-actions">
        <slot name="bulk-actions"></slot>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.veo-table-toolbar {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-3);

  &__main {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--veo-space-3);
  }

  &__leading {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  &__filters {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--veo-space-2);
    flex: 1;
    min-width: 0;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: var(--veo-space-2);
    flex-shrink: 0;
    margin-left: auto;
  }

  &__bulk {
    display: flex;
    align-items: center;
    gap: var(--veo-space-4);
    padding: var(--veo-space-2) var(--veo-space-3);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-brand-subtle);
  }

  &__count {
    @include text-body-small;
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-primary);
    white-space: nowrap;
  }

  &__bulk-actions {
    display: flex;
    align-items: center;
    gap: var(--veo-space-2);
  }
}
</style>
