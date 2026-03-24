<script setup lang="ts">
import { computed } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'

import type { PortalCardEmits, PortalCardProps, PortalStatus } from './PortalCard.types'

const props = defineProps<PortalCardProps>()
const emit  = defineEmits<PortalCardEmits>()

const statusMap: Record<PortalStatus, { label: string; variant: 'default' | 'green' | 'yellow' | 'red' | 'purple'; icon: string }> = {
  active:   { label: 'Ativo',       variant: 'green',   icon: 'CheckCircle'  },
  error:    { label: 'Erro de sync', variant: 'red',    icon: 'DangerTriangle' },
  inactive: { label: 'Inativo',     variant: 'default', icon: 'MinusCircle'  },
}

const statusInfo = computed(() => statusMap[props.status])
</script>

<template>
  <div class="veo-portal-card" :class="`-${status}`">
    <div class="veo-portal-card__header">
      <div class="veo-portal-card__brand">
        <span class="veo-portal-card__name">{{ name }}</span>
        <span class="veo-portal-card__slug">{{ slug }}</span>
      </div>
      <VeoBadge
        :label="statusInfo.label"
        :variant="statusInfo.variant"
        :show-bullet="false"
        size="sm"
      />
    </div>

    <div class="veo-portal-card__stats">
      <div class="veo-portal-card__stat">
        <span class="veo-portal-card__stat-value">{{ activeListings }}</span>
        <span class="veo-portal-card__stat-label">anúncios ativos</span>
      </div>
      <div v-if="lastSync" class="veo-portal-card__stat">
        <VeoIcon icon="Refresh" :size="12" variant="muted" aria-hidden="true" />
        <span class="veo-portal-card__stat-label">{{ lastSync }}</span>
      </div>
    </div>

    <div class="veo-portal-card__actions">
      <VeoButton
        label="Sincronizar"
        variant="secondary"
        size="sm"
        leading-icon="Refresh"
        :disabled="status === 'inactive'"
        @click.stop="emit('sync')"
      />
      <VeoButton
        label="Configurar"
        variant="ghost"
        size="sm"
        @click.stop="emit('configure')"
      />
    </div>
  </div>
</template>

<style lang="scss">
.veo-portal-card {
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
    gap: 2px;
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

  &__stats {
    display: flex;
    align-items: center;
    gap: var(--veo-space-4);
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
  }
}
</style>
