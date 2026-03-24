<script setup lang="ts">
import { computed } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'
import { VeoSpinner } from '@/components/primitives/Spinner'

import type { PortalRowSlug, PortalStatusRowEmits, PortalStatusRowProps } from './PortalStatusRow.types'

const props = withDefaults(defineProps<PortalStatusRowProps>(), {
  activeListings: 0,
})

const emit = defineEmits<PortalStatusRowEmits>()

const portalIcons: Record<PortalRowSlug, string> = {
  olx:         'Global',
  webmotors:   'Global',
  icarros:     'Global',
  mercadolivre:'Global',
  autoline:    'Global',
}

const statusMap = {
  active:   { label: 'Ativo',       variant: 'green'   as const },
  error:    { label: 'Erro de sync', variant: 'red'    as const },
  inactive: { label: 'Inativo',     variant: 'default' as const },
  syncing:  { label: 'Sincronizando', variant: 'yellow' as const },
}

const statusInfo  = computed(() => statusMap[props.status])
const isSyncing   = computed(() => props.status === 'syncing')
const portalIcon  = computed(() => portalIcons[props.slug] ?? 'Global')
</script>

<template>
  <div class="veo-portal-status-row" :class="status === 'error' && '-error'">
    <!-- Portal identity -->
    <div class="veo-portal-status-row__identity">
      <div class="veo-portal-status-row__icon-wrap">
        <VeoSpinner v-if="isSyncing" size="sm" variant="brand" />
        <VeoIcon v-else :icon="portalIcon" :size="20" variant="muted" aria-hidden="true" />
      </div>
      <div class="veo-portal-status-row__info">
        <p class="veo-portal-status-row__name">{{ name }}</p>
        <p v-if="errorMessage && status === 'error'" class="veo-portal-status-row__error-msg">
          {{ errorMessage }}
        </p>
        <p v-else-if="lastSync" class="veo-portal-status-row__last-sync">
          Última sync: {{ lastSync }}
        </p>
      </div>
    </div>

    <!-- Stats + status -->
    <div class="veo-portal-status-row__meta">
      <span class="veo-portal-status-row__listings">
        {{ activeListings }} anúncio{{ activeListings !== 1 ? 's' : '' }}
      </span>
      <VeoBadge :label="statusInfo.label" :variant="statusInfo.variant" size="sm" />
    </div>

    <!-- Actions -->
    <div class="veo-portal-status-row__actions">
      <VeoButton
        variant="ghost"
        size="sm"
        leading-icon="Refresh"
        :loading="isSyncing"
        aria-label="Sincronizar"
        @click="emit('sync', slug)"
      />
      <VeoButton
        variant="ghost"
        size="sm"
        leading-icon="Settings"
        aria-label="Configurar"
        @click="emit('configure', slug)"
      />
    </div>
  </div>
</template>

<style lang="scss">
.veo-portal-status-row {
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
    width: 36px;
    height: 36px;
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

  &__listings {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: var(--veo-space-1);
    flex-shrink: 0;
  }
}
</style>
