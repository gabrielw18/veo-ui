<script setup lang="ts">
import { VeoSkeleton } from '@/components/data/Skeleton'
import { VeoIcon } from '@/components/primitives/Icon'

import type { LeadEventType, LeadTimelineProps } from './LeadTimeline.types'

withDefaults(defineProps<LeadTimelineProps>(), {
  loading: false,
})

const eventConfig: Record<LeadEventType, { icon: string; color: string }> = {
  created:   { icon: 'AddCircle',       color: 'var(--veo-brand-default)'   },
  contacted: { icon: 'Phone',           color: 'var(--veo-brand-default)'   },
  message:   { icon: 'ChatRoundDots',   color: 'var(--veo-status-success)'  },
  call:      { icon: 'Phone',           color: 'var(--veo-status-info)'     },
  qualified: { icon: 'CheckCircle',     color: 'var(--veo-status-success)'  },
  lost:      { icon: 'CloseCircle',     color: 'var(--veo-status-error)'    },
  won:       { icon: 'Trophy',          color: 'var(--veo-status-success)'  },
  note:      { icon: 'Notebook',        color: 'var(--veo-status-warning)'  },
  visit:     { icon: 'MapPoint',        color: 'var(--veo-accent-default)'  },
}

function getConfig(type: LeadEventType) {
  return eventConfig[type] ?? { icon: 'Clock', color: 'var(--veo-text-muted)' }
}
</script>

<template>
  <div class="veo-lead-timeline" :aria-busy="loading">
    <!-- Loading skeleton -->
    <template v-if="loading">
      <div v-for="i in 4" :key="i" class="veo-lead-timeline__skeleton">
        <VeoSkeleton variant="circle" width="32" height="32" />
        <div style="flex: 1">
          <VeoSkeleton variant="text" :lines="2" />
        </div>
      </div>
    </template>

    <!-- Events -->
    <template v-else>
      <div
        v-for="(event, index) in events"
        :key="event.id"
        class="veo-lead-timeline__item"
      >
        <!-- Connector line -->
        <div class="veo-lead-timeline__connector">
          <div
            class="veo-lead-timeline__dot"
            :style="{ '--event-color': getConfig(event.type).color }"
          >
            <VeoIcon
              :icon="getConfig(event.type).icon"
              :size="14"
              aria-hidden="true"
            />
          </div>
          <div v-if="index < events.length - 1" class="veo-lead-timeline__line"></div>
        </div>

        <!-- Content -->
        <div class="veo-lead-timeline__content">
          <div class="veo-lead-timeline__header">
            <p class="veo-lead-timeline__title">{{ event.title }}</p>
            <time class="veo-lead-timeline__time">{{ event.time }}</time>
          </div>
          <p v-if="event.description" class="veo-lead-timeline__description">
            {{ event.description }}
          </p>
          <p v-if="event.author" class="veo-lead-timeline__author">
            por {{ event.author }}
          </p>
        </div>
      </div>
    </template>
  </div>
</template>

<style lang="scss">
.veo-lead-timeline {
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
    width: 32px;
  }

  &__dot {
    width: 32px;
    height: 32px;
    border-radius: var(--veo-radius-full);
    background-color: rgba(0, 0, 0, 0.06);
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
