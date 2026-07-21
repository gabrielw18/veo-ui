<script setup lang="ts">
import { computed } from 'vue'

import { VeoToggle } from '@/components/forms/Toggle'
import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'
import { VeoSpinner } from '@/components/primitives/Spinner'
import { useVeoLocale } from '@/locale'

import type { IntegrationStatusRowEmits, IntegrationStatusRowProps } from './IntegrationStatusRow.types'

const props = withDefaults(defineProps<IntegrationStatusRowProps>(), {
  icon: 'Global',
})

const emit = defineEmits<IntegrationStatusRowEmits>()

const { t } = useVeoLocale()

const statusMap = computed(() => ({
  active:   { label: t('integrationStatus.active'),    variant: 'green'   as const },
  error:    { label: t('integrationStatus.syncError'), variant: 'red'     as const },
  inactive: { label: t('integrationStatus.inactive'),  variant: 'default' as const },
  syncing:  { label: t('integrationStatus.syncing'),   variant: 'yellow'  as const },
}))

const statusInfo = computed(() => statusMap.value[props.status])
const isSyncing  = computed(() => props.status === 'syncing')

function statSummary() {
  if (!props.primaryStat) return ''
  return `${props.primaryStat.value} · ${props.primaryStat.label}`
}
</script>

<template>
  <div class="veo-integration-status-row" :class="status === 'error' && '-error'">
    <div class="veo-integration-status-row__identity">
      <div class="veo-integration-status-row__icon-wrap">
        <VeoSpinner v-if="isSyncing" size="sm" variant="brand" />
        <VeoIcon v-else :icon="icon" :size="20" variant="muted" aria-hidden="true" />
      </div>
      <div class="veo-integration-status-row__info">
        <p class="veo-integration-status-row__name">{{ name }}</p>
        <p v-if="description" class="veo-integration-status-row__desc">{{ description }}</p>
        <p v-if="errorMessage && status === 'error'" class="veo-integration-status-row__error-msg">
          {{ errorMessage }}
        </p>
        <p v-else-if="lastSyncLabel" class="veo-integration-status-row__last-sync">
          {{ lastSyncLabel }}
        </p>
      </div>
    </div>

    <div class="veo-integration-status-row__meta">
      <span v-if="primaryStat" class="veo-integration-status-row__stat">{{ statSummary() }}</span>
      <slot name="chips"></slot>
      <VeoBadge :label="statusLabel ?? statusInfo.label" :variant="statusInfo.variant" size="sm" />
    </div>

    <div class="veo-integration-status-row__actions">
      <VeoToggle
        v-if="showToggle"
        :model-value="!!enabled"
        :disabled="toggleDisabled"
        :aria-label="toggleLabel ?? 'Ativar'"
        @update:model-value="(v: boolean) => emit('toggle', v, slug)"
      />
      <VeoButton
        v-if="!hideSync"
        variant="ghost"
        size="sm"
        leading-icon="Refresh"
        :loading="isSyncing"
        :aria-label="t('integrationActions.sync')"
        class="veo-integration-status-row__action-btn"
        @click="emit('sync', slug)"
      />
      <VeoButton
        variant="ghost"
        size="sm"
        leading-icon="Settings"
        :aria-label="t('integrationActions.configure')"
        class="veo-integration-status-row__action-btn"
        @click="emit('configure', slug)"
      />
    </div>
  </div>
</template>

<style lang="scss">
.veo-integration-status-row {
  display: flex;
  align-items: center;
  gap: var(--veo-space-3);
  padding: var(--veo-space-3) var(--veo-space-4);
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
  transition:
    border-color     var(--veo-transition-fast),
    background-color var(--veo-transition-fast);

  &.-error {
    border-color: var(--veo-status-error);
    background-color: var(--veo-status-error-bg);
  }

  &__identity {
    display: flex;
    align-items: center;
    gap: var(--veo-space-3);
    flex: 1;
    min-width: 0;
  }

  &__icon-wrap {
    width: var(--veo-space-10);
    height: var(--veo-space-10);
    border-radius: var(--veo-radius-sm);
    border: 1px solid var(--veo-border-default);
    background-color: var(--veo-bg-base);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__name {
    font-size: var(--veo-font-size-sm);
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__desc {
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-secondary);
    margin: 0;
  }

  &__last-sync {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
    margin: 0;
  }

  &__error-msg {
    font-size: var(--veo-font-size-xs);
    color: var(--veo-status-error);
    margin: 0;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: var(--veo-space-3);
    flex-shrink: 0;
  }

  &__stat {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
    white-space: nowrap;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: var(--veo-space-1);
    flex-shrink: 0;
  }

  &__action-btn {
    min-width: var(--veo-space-10);
    min-height: var(--veo-space-10);
  }

  // Empilha verticalmente em telas estreitas: identidade → meta → ações.
  // Sem isso, meta/ações (flex-shrink: 0) espremem a identidade a ~0px e o
  // nome/descrição quebram uma palavra por linha.
  @media (max-width: 560px) {
    flex-direction: column;
    align-items: stretch;

    &__meta {
      flex-wrap: wrap;
    }

    &__meta,
    &__actions {
      flex-shrink: 1;
    }
  }
}
</style>
