<script setup lang="ts">
import { VeoSkeleton } from '@/components/data/Skeleton'
import { VeoIcon } from '@/components/primitives/Icon'

import type { TimelineProps } from './Timeline.types'

withDefaults(defineProps<TimelineProps>(), {
  loading: false,
})

const SKELETON_ROWS = 3
</script>

<template>
  <div class="veo-timeline">
    <template v-if="loading">
      <div
        v-for="i in SKELETON_ROWS"
        :key="i"
        class="veo-timeline__item"
      >
        <div class="veo-timeline__left">
          <VeoSkeleton variant="circle" width="32" height="32" />
          <span v-if="i < SKELETON_ROWS" class="veo-timeline__line" aria-hidden="true"></span>
        </div>
        <div class="veo-timeline__content">
          <VeoSkeleton width="140" height="14" />
          <VeoSkeleton width="200" height="12" />
          <VeoSkeleton width="80" height="10" />
        </div>
      </div>
    </template>

    <template v-else>
      <div
        v-for="(item, index) in items"
        :key="item.id"
        class="veo-timeline__item"
      >
        <div class="veo-timeline__left">
          <div
            class="veo-timeline__circle"
            :class="`-${item.variant ?? 'default'}`"
          >
            <VeoIcon
              :icon="item.icon ?? 'Clock'"
              :size="16"
              aria-hidden="true"
            />
          </div>
          <span
            v-if="index < items.length - 1"
            class="veo-timeline__line"
            aria-hidden="true"
          ></span>
        </div>

        <div class="veo-timeline__content">
          <p class="veo-timeline__title">{{ item.title }}</p>
          <p v-if="item.description" class="veo-timeline__description">{{ item.description }}</p>
          <span class="veo-timeline__time">{{ item.time }}</span>
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
.veo-timeline {
  display: flex;
  flex-direction: column;

  &__item {
    display: flex;
    gap: var(--veo-space-3);
  }

  &__left {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
  }

  &__circle {
    width: 32px;
    height: 32px;
    border-radius: var(--veo-radius-full);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--veo-text-muted);
    background-color: var(--veo-bg-surface-2);

    &.-success { background-color: var(--veo-status-success-bg); color: var(--veo-status-success); }
    &.-warning { background-color: var(--veo-status-warning-bg); color: var(--veo-status-warning); }
    &.-error   { background-color: var(--veo-status-error-bg);   color: var(--veo-status-error); }
    &.-info    { background-color: var(--veo-brand-subtle);       color: var(--veo-brand-default); }
  }

  &__line {
    flex: 1;
    width: 1px;
    background-color: var(--veo-border-default);
    margin: var(--veo-space-1) 0;
    min-height: var(--veo-space-4);
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
    padding-bottom: var(--veo-space-5);
    min-width: 0;
  }

  &__title {
    font-size: var(--veo-font-size-sm);
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-primary);
    margin: 0;
    padding-top: var(--veo-space-1);
  }

  &__description {
    font-size: var(--veo-font-size-sm);
    color: var(--veo-text-muted);
    margin: 0;
    @include truncate;
  }

  &__time {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
  }
}
</style>
