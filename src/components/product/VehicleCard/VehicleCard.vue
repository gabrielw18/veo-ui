<script setup lang="ts">
import { computed } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'

import type { VehicleCardEmits, VehicleCardProps, VehicleStatus } from './VehicleCard.types'

const props = withDefaults(defineProps<VehicleCardProps>(), {
  portals:  0,
  selected: false,
})

const emit = defineEmits<VehicleCardEmits>()

const statusMap: Record<VehicleStatus, { label: string; variant: 'default' | 'green' | 'yellow' | 'red' | 'purple' }> = {
  published: { label: 'Publicado',      variant: 'green'   },
  pending:   { label: 'Ag. publicação', variant: 'yellow'  },
  draft:     { label: 'Rascunho',       variant: 'default' },
  sold:      { label: 'Vendido',        variant: 'purple'  },
}

const statusInfo = computed(() => statusMap[props.status])

function formatKm(km: number) {
  return new Intl.NumberFormat('pt-BR').format(km) + ' km'
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(price)
}
</script>

<template>
  <article
    class="veo-vehicle-card"
    :class="selected && '-selected'"
    @click="emit('click', id)"
  >
    <!-- Imagem -->
    <div class="veo-vehicle-card__thumb">
      <img
        v-if="image"
        :src="image"
        :alt="name"
        class="veo-vehicle-card__img"
      />
      <VeoIcon
        v-else
        icon="Car"
        :size="40"
        aria-hidden="true"
        class="veo-vehicle-card__placeholder-icon"
      />
      <div class="veo-vehicle-card__status">
        <VeoBadge
          :label="statusInfo.label"
          :variant="statusInfo.variant"
          size="sm"
        />
      </div>
    </div>

    <!-- Info -->
    <div class="veo-vehicle-card__body">
      <p class="veo-vehicle-card__name">{{ name }}</p>
      <div class="veo-vehicle-card__meta">
        <span>{{ year }}</span>
        <span aria-hidden="true">·</span>
        <span>{{ formatKm(km) }}</span>
        <span aria-hidden="true">·</span>
        <span>{{ transmission }}</span>
      </div>
      <div class="veo-vehicle-card__footer">
        <span class="veo-vehicle-card__price">{{ formatPrice(price) }}</span>
        <span class="veo-vehicle-card__portals">{{ portals }} portais</span>
      </div>
    </div>

    <!-- Ações -->
    <div class="veo-vehicle-card__actions" @click.stop>
      <VeoButton
        variant="ghost"
        size="sm"
        leading-icon="Pen"
        aria-label="Editar veículo"
        @click="emit('edit', id)"
      />
      <VeoButton
        variant="ghost"
        size="sm"
        leading-icon="TrashBinMinimalistic"
        aria-label="Excluir veículo"
        @click="emit('delete', id)"
      />
    </div>
  </article>
</template>

<style lang="scss">
.veo-vehicle-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: border-color var(--veo-transition-fast);

  &:hover {
    border-color: var(--veo-border-strong);

    .veo-vehicle-card__actions {
      opacity: 1;
    }
  }

  &.-selected {
    border-color: var(--veo-brand-default);
    box-shadow: 0 0 0 2px rgba(47, 111, 237, 0.2);
  }

  &__thumb {
    position: relative;
    height: 144px;
    background-color: var(--veo-bg-base);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  &__img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__status {
    position: absolute;
    top: var(--veo-space-2);
    right: var(--veo-space-2);
  }

  &__placeholder-icon {
    color: var(--veo-text-muted);
  }

  &__body {
    display: flex;
    flex-direction: column;
    padding: var(--veo-space-3);
  }

  &__name {
    font-family: var(--veo-font-body);
    font-weight: var(--veo-font-weight-semibold);
    font-size: var(--veo-font-size-sm);
    color: var(--veo-text-primary);
    margin: 0 0 var(--veo-space-1);
    @include truncate;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: var(--veo-space-1);
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
    flex-wrap: wrap;
    margin-bottom: var(--veo-space-2);
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__price {
    font-family: var(--veo-font-display);
    font-weight: var(--veo-font-weight-black);
    font-size: var(--veo-font-size-xl);
    color: var(--veo-brand-default);
    line-height: 1;
  }

  &__portals {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
  }

  &__actions {
    position: absolute;
    top: var(--veo-space-2);
    left: var(--veo-space-2);
    display: flex;
    gap: var(--veo-space-1);
    opacity: 0;
    transition: opacity var(--veo-transition-fast);
    background-color: var(--veo-bg-surface);
    border-radius: var(--veo-radius-xs);
    border: 1px solid var(--veo-border-default);
    padding: 2px;
  }
}
</style>
