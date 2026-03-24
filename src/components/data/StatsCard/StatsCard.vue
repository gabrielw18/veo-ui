<script setup lang="ts">
import { computed } from 'vue'

import { VeoSkeleton } from '@/components/data/Skeleton'
import { VeoIcon } from '@/components/primitives/Icon'
import { VeoIconBox } from '@/components/primitives/IconBox'

import type { StatsCardProps } from './StatsCard.types'

const props = defineProps<StatsCardProps>()

const trendIcon = computed(() => {
  if (props.trend === 'up')   return 'AltArrowUp'
  if (props.trend === 'down') return 'AltArrowDown'
  return 'Minus'
})

const trendClass = computed(() => {
  if (props.trend === 'up')   return '-up'
  if (props.trend === 'down') return '-down'
  return '-neutral'
})
</script>

<template>
  <div class="veo-stats-card">
    <div class="veo-stats-card__header">
      <p class="veo-stats-card__label">{{ label }}</p>
      <VeoIconBox v-if="icon" :icon="icon" size="sm" />
    </div>

    <div class="veo-stats-card__body">
      <VeoSkeleton v-if="loading" height="36" width="120" />
      <p v-else class="veo-stats-card__value">{{ value }}</p>
    </div>

    <div v-if="trend || trendValue" class="veo-stats-card__trend" :class="trendClass">
      <VeoIcon :icon="trendIcon" :size="14" aria-hidden="true" />
      <span v-if="trendValue" class="veo-stats-card__trend-value">{{ trendValue }}</span>
      <span v-if="trendLabel" class="veo-stats-card__trend-label">{{ trendLabel }}</span>
    </div>
  </div>
</template>

<style lang="scss">
.veo-stats-card {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-3);
  padding: var(--veo-space-5);
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-3);
  }

  &__label {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
    @include truncate;
  }

  &__body {
    display: flex;
    align-items: baseline;
  }

  &__value {
    @include text-heading-h4;
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__trend {
    display: inline-flex;
    align-items: center;
    gap: var(--veo-space-1);

    &-value {
      @include text-caption;
      font-weight: var(--veo-font-weight-semibold);
    }

    &-label {
      @include text-caption;
      color: var(--veo-text-muted);
    }

    &.-up      { color: var(--veo-status-success); }
    &.-down    { color: var(--veo-status-error); }
    &.-neutral { color: var(--veo-text-muted); }
  }
}
</style>
