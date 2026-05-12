<script setup lang="ts">
import { VeoSkeleton } from '@/components/data/Skeleton'
import { VeoIcon } from '@/components/primitives/Icon'

import type { ActivityEventType, ActivityTimelineProps } from './ActivityTimeline.types'

withDefaults(defineProps<ActivityTimelineProps>(), {
  loading:      false,
  authorPrefix: '',
})

const eventConfig: Record<ActivityEventType, { icon: string; color: string }> = {
  created:   { icon: 'AddCircle',     color: 'var(--veo-brand-default)'   },
  message:   { icon: 'ChatRoundDots', color: 'var(--veo-status-success)'  },
  call:      { icon: 'Phone',         color: 'var(--veo-status-info)'     },
  qualified: { icon: 'CheckCircle',   color: 'var(--veo-status-success)'  },
  lost:      { icon: 'CloseCircle',   color: 'var(--veo-status-error)'    },
  won:       { icon: 'Trophy',        color: 'var(--veo-status-success)'  },
  note:      { icon: 'Notebook',      color: 'var(--veo-status-warning)'  },
  visit:     { icon: 'MapPoint',      color: 'var(--veo-accent-default)'  },
  custom:    { icon: 'Clock',         color: 'var(--veo-text-muted)'      },
}

function getConfig(type: ActivityEventType) {
  return eventConfig[type] ?? eventConfig.custom
}
</script>

<template>
  <div class="veo-activity-timeline" :aria-busy="loading">
    <template v-if="loading">
      <div v-for="i in 4" :key="i" class="veo-activity-timeline__skeleton">
        <VeoSkeleton variant="circle" width="32" height="32" />
        <div style="flex: 1">
          <VeoSkeleton variant="text" :lines="2" />
        </div>
      </div>
    </template>

    <template v-else>
      <div
        v-for="(event, index) in events"
        :key="event.id"
        class="veo-activity-timeline__item"
      >
        <div class="veo-activity-timeline__connector">
          <div
            class="veo-activity-timeline__dot"
            :style="{
              '--event-color': event.color ?? getConfig(event.type).color,
            }"
          >
            <VeoIcon
              :icon="event.icon ?? getConfig(event.type).icon"
              :size="14"
              aria-hidden="true"
            />
          </div>
          <div v-if="index < events.length - 1" class="veo-activity-timeline__line"></div>
        </div>

        <div class="veo-activity-timeline__content">
          <slot name="event" :event="event">
            <div class="veo-activity-timeline__header">
              <p class="veo-activity-timeline__title">{{ event.title }}</p>
              <time class="veo-activity-timeline__time">{{ event.time }}</time>
            </div>
            <p v-if="event.description" class="veo-activity-timeline__description">
              {{ event.description }}
            </p>
            <p v-if="event.author" class="veo-activity-timeline__author">
              <template v-if="authorPrefix">{{ authorPrefix }} </template>{{ event.author }}
            </p>
          </slot>
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
.veo-activity-timeline {
  display: flex;
  flex-direction: column;

  &__skeleton {
    display: flex;
    gap: var(--veo-space-3);
    padding-bottom: var(--veo-space-4);
  }

  &__item {
    display: flex;
    gap: var(--veo-space-3);
  }

  &__connector {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
    width: var(--veo-space-8);
  }

  &__dot {
    width: var(--veo-space-8);
    height: var(--veo-space-8);
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-bg-surface-2);
    border: 1px solid var(--veo-border-default);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--event-color, var(--veo-text-muted));
    flex-shrink: 0;
  }

  &__line {
    width: 1px;
    flex: 1;
    min-height: var(--veo-space-4);
    background-color: var(--veo-border-default);
    margin: var(--veo-space-1) 0;
  }

  &__content {
    flex: 1;
    padding-bottom: var(--veo-space-4);
    min-width: 0;
  }

  &__header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--veo-space-2);
    margin-bottom: var(--veo-space-1);
  }

  &__title {
    font-size: var(--veo-font-size-sm);
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__time {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
    white-space: nowrap;
    flex-shrink: 0;
  }

  &__description {
    font-size: var(--veo-font-size-sm);
    color: var(--veo-text-secondary);
    margin: 0 0 var(--veo-space-1);
  }

  &__author {
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
    margin: 0;
  }
}
</style>
