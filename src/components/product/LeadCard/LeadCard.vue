<script setup lang="ts">
import { computed } from 'vue'

import { VeoAvatarRounded } from '@/components/primitives/Avatar'
import { VeoBadge } from '@/components/primitives/Badge'
import { VeoIcon } from '@/components/primitives/Icon'

import type { LeadCardEmits, LeadCardProps, LeadChannel, LeadStatus } from './LeadCard.types'

const props = defineProps<LeadCardProps>()
const emit  = defineEmits<LeadCardEmits>()

const channelMap: Record<LeadChannel, { icon: string; variant: 'default' | 'green' | 'amber' | 'blue' | 'purple' | 'red' }> = {
  whatsapp:  { icon: 'ChatRoundDots', variant: 'green'   },
  olx:       { icon: 'Globe',         variant: 'amber'   },
  webmotors: { icon: 'Globe',         variant: 'blue'    },
  site:      { icon: 'Monitor',       variant: 'default' },
  icarros:   { icon: 'Globe',         variant: 'purple'  },
}

const statusMap: Record<LeadStatus, { label: string; variant: 'default' | 'green' | 'yellow' | 'red' | 'purple' }> = {
  new:       { label: 'Novo',         variant: 'default' },
  contacted: { label: 'Contactado',   variant: 'yellow'  },
  qualified: { label: 'Qualificado',  variant: 'green'   },
  lost:      { label: 'Perdido',      variant: 'red'     },
}

const channelInfo = computed(() => channelMap[props.channel])
const statusInfo  = computed(() => statusMap[props.status])

const initials = computed(() =>
  props.name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase(),
)
</script>

<template>
  <article
    class="veo-lead-card"
    @click="emit('click', id)"
  >
    <VeoAvatarRounded
      :initials="initials"
      size="md"
    />

    <div class="veo-lead-card__info">
      <p class="veo-lead-card__name">{{ name }}</p>
      <p class="veo-lead-card__vehicle">{{ vehicle }}</p>
    </div>

    <div class="veo-lead-card__right">
      <div class="veo-lead-card__top">
        <VeoBadge :label="statusInfo.label" :variant="statusInfo.variant" size="sm" />
        <span class="veo-lead-card__time">{{ time }}</span>
      </div>
      <div class="veo-lead-card__channel">
        <VeoIcon
          :icon="channelInfo.icon"
          :size="14"
          :variant="channelInfo.variant"
          aria-hidden="true"
        />
        <span class="veo-lead-card__channel-name">{{ channel }}</span>
      </div>
    </div>
  </article>
</template>

<style lang="scss">
.veo-lead-card {
  display: flex;
  align-items: center;
  gap: var(--veo-space-3);
  padding: var(--veo-space-3) var(--veo-space-4);
  background-color: var(--veo-bg-surface);
  border-bottom: 1px solid var(--veo-border-default);
  cursor: pointer;
  transition: background-color var(--veo-transition-fast);

  &:last-child { border-bottom: none; }

  &:hover {
    background-color: var(--veo-bg-surface-2);
  }

  &__info {
    flex: 1;
    min-width: 0;
  }

  &__name {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    margin: 0;
    @include truncate;
  }

  &__vehicle {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 2px 0 0;
    @include truncate;
  }

  &__right {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: var(--veo-space-1);
    flex-shrink: 0;
  }

  &__top {
    display: flex;
    align-items: center;
    gap: var(--veo-space-2);
  }

  &__time {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xxxs);
    color: var(--veo-text-disabled);
    white-space: nowrap;
  }

  &__channel {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  &__channel-name {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xxxs);
    color: var(--veo-text-muted);
    text-transform: capitalize;
  }
}
</style>
