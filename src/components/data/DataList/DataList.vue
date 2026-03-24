<script setup lang="ts">
import { computed } from 'vue'

import { VeoSkeleton } from '@/components/data/Skeleton'

import type { DataListProps } from './DataList.types'

const props = withDefaults(defineProps<DataListProps>(), {
  columns: 1,
  items:   () => [],
})

const gridStyle = computed(() => ({
  gridTemplateColumns: `repeat(${props.columns}, 1fr)`,
}))
</script>

<template>
  <dl class="veo-data-list" :style="gridStyle">
    <template v-if="loading">
      <div v-for="i in 6" :key="i" class="veo-data-list__item">
        <VeoSkeleton variant="text" height="12" width="80" />
        <VeoSkeleton variant="text" height="16" />
      </div>
    </template>

    <template v-else-if="items.length">
      <div
        v-for="item in items"
        :key="item.label"
        class="veo-data-list__item"
      >
        <dt class="veo-data-list__label">{{ item.label }}</dt>
        <dd class="veo-data-list__value">
          <slot :name="item.label" :item="item">
            {{ item.value ?? '—' }}
          </slot>
        </dd>
      </div>
    </template>

    <slot v-else></slot>
  </dl>
</template>

<style lang="scss">
.veo-data-list {
  display: grid;
  gap: var(--veo-space-4) var(--veo-space-6);
  margin: 0;

  &__item {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
    min-width: 0;
  }

  &__label {
    @include text-caption;
    color: var(--veo-text-muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  &__value {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    margin: 0;
    @include truncate;
  }
}
</style>
