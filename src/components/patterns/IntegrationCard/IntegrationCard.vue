<script setup lang="ts">
import { computed } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'
import { useVeoLocale } from '@/locale'

import type { IntegrationCardEmits, IntegrationCardProps, IntegrationStatus } from './IntegrationCard.types'

const props = defineProps<IntegrationCardProps>()

const emit = defineEmits<IntegrationCardEmits>()

defineSlots<{
  brand?: () => unknown
  stats?: () => unknown
  actions?: () => unknown
}>()

const { t } = useVeoLocale()

const statusMap = computed<Record<IntegrationStatus, { label: string; variant: 'default' | 'green' | 'yellow' | 'red' | 'purple' }>>(() => ({
  active:   { label: t('integrationStatus.active'),    variant: 'green'   },
  error:    { label: t('integrationStatus.syncError'), variant: 'red'     },
  inactive: { label: t('integrationStatus.inactive'),  variant: 'default' },
  syncing:  { label: t('integrationStatus.syncing'),   variant: 'yellow'  },
}))

const statusInfo = computed(() => statusMap.value[props.status])

const isInactive = computed(() => props.status === 'inactive')

const syncLabelResolved = computed(() => props.syncLabel ?? t('integrationActions.sync'))
const configureLabelResolved = computed(() => props.configureLabel ?? t('integrationActions.configure'))
</script>

<template>
  <div class="veo-integration-card" :class="`-${status}`">
    <div class="veo-integration-card__header">
      <div class="veo-integration-card__brand">
        <slot name="brand"></slot>
        <span class="veo-integration-card__name">{{ name }}</span>
        <span v-if="slug" class="veo-integration-card__slug">{{ slug }}</span>
      </div>
      <VeoBadge
        :label="statusInfo.label"
        :variant="statusInfo.variant"
        :show-bullet="false"
        size="sm"
      />
    </div>

    <p v-if="status === 'error' && errorMessage" class="veo-integration-card__error">
      {{ errorMessage }}
    </p>

    <div class="veo-integration-card__stats">
      <slot name="stats">
        <div v-if="primaryStat" class="veo-integration-card__stat">
          <span class="veo-integration-card__stat-value">{{ primaryStat.value }}</span>
          <span class="veo-integration-card__stat-label">{{ primaryStat.label }}</span>
        </div>
        <div v-if="lastSyncLabel" class="veo-integration-card__stat">
          <VeoIcon icon="Refresh" :size="12" variant="muted" aria-hidden="true" />
          <span class="veo-integration-card__stat-label">{{ lastSyncLabel }}</span>
        </div>
      </slot>
    </div>

    <div class="veo-integration-card__actions">
      <slot name="actions">
        <VeoButton
          :label="syncLabelResolved"
          variant="secondary"
          size="sm"
          leading-icon="Refresh"
          :disabled="isInactive"
          @click.stop="emit('sync')"
        />
        <VeoButton
          :label="configureLabelResolved"
          variant="ghost"
          size="sm"
          @click.stop="emit('configure')"
        />
      </slot>
    </div>
  </div>
</template>

<style lang="scss">
.veo-integration-card {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-4);
  padding: var(--veo-space-4) var(--veo-space-5);
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
  transition: border-color var(--veo-transition-fast);

  &.-error {
    border-color: var(--veo-status-error);
    background-color: var(--veo-status-error-bg);
  }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--veo-space-3);
  }

  &__brand {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-0-5);
  }

  &__name {
    @include text-body-semibold;
    color: var(--veo-text-primary);
  }

  &__slug {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xxxs);
    color: var(--veo-text-muted);
    text-transform: lowercase;
  }

  &__error {
    @include text-caption;
    color: var(--veo-status-error);
    margin: calc(var(--veo-space-2) * -1) 0 0;
  }

  &__stats {
    display: flex;
    align-items: center;
    gap: var(--veo-space-4);
    flex-wrap: wrap;
  }

  &__stat {
    display: flex;
    align-items: center;
    gap: var(--veo-space-1);
  }

  &__stat-value {
    font-family: var(--veo-font-display);
    font-weight: var(--veo-font-weight-bold);
    font-size: var(--veo-font-size-lg);
    color: var(--veo-text-primary);
  }

  &__stat-label {
    @include text-caption;
    color: var(--veo-text-muted);
  }

  &__actions {
    display: flex;
    gap: var(--veo-space-2);
    flex-wrap: wrap;
  }
}
</style>
