<script setup lang="ts">
import { computed } from 'vue'

import { VeoAvatarRounded } from '@/components/primitives/Avatar'
import { VeoBadge } from '@/components/primitives/Badge'
import { VeoIcon } from '@/components/primitives/Icon'
import { useVeoLocale } from '@/locale'

import type { InquiryCardEmits, InquiryCardProps, InquiryStatus } from './InquiryCard.types'

const props = defineProps<InquiryCardProps>()
const emit  = defineEmits<InquiryCardEmits>()

defineSlots<{
  avatar?: () => unknown
  source?: () => unknown
}>()

const { t } = useVeoLocale()

const statusMap = computed<Record<InquiryStatus, { label: string; variant: 'default' | 'green' | 'yellow' | 'red' | 'purple' }>>(() => ({
  new:    { label: t('inquiryStatus.new'),    variant: 'default' },
  active: { label: t('inquiryStatus.active'), variant: 'yellow'  },
  won:    { label: t('inquiryStatus.won'),    variant: 'green'   },
  lost:   { label: t('inquiryStatus.lost'),   variant: 'red'     },
}))

const statusInfo = computed(() => {
  if (!props.status) return null
  const base = statusMap.value[props.status]
  return { ...base, label: props.statusLabel ?? base.label }
})

const derivedInitials = computed(() => {
  if (props.initials) return props.initials
  return props.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()
})

const sourceText = computed(() => props.sourceLabel ?? props.source ?? '')

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    emit('click', props.id)
  }
}
</script>

<template>
  <article
    class="veo-inquiry-card"
    role="button"
    tabindex="0"
    @click="emit('click', id)"
    @keydown="onKeydown($event)"
  >
    <slot name="avatar">
      <VeoAvatarRounded
        :initials="derivedInitials"
        size="md"
      />
    </slot>

    <div class="veo-inquiry-card__info">
      <p class="veo-inquiry-card__name">{{ name }}</p>
      <p v-if="subtitle" class="veo-inquiry-card__subtitle">{{ subtitle }}</p>
    </div>

    <div class="veo-inquiry-card__right">
      <div class="veo-inquiry-card__top">
        <VeoBadge
          v-if="statusInfo"
          :label="statusInfo.label"
          :variant="statusInfo.variant"
          size="sm"
        />
        <span v-if="time" class="veo-inquiry-card__time">{{ time }}</span>
      </div>

      <div v-if="$slots.source || sourceText" class="veo-inquiry-card__source">
        <slot name="source">
          <VeoIcon
            v-if="sourceIcon"
            :icon="sourceIcon"
            :size="14"
            variant="muted"
            aria-hidden="true"
          />
          <span class="veo-inquiry-card__source-text">{{ sourceText }}</span>
        </slot>
      </div>
    </div>
  </article>
</template>

<style lang="scss">
.veo-inquiry-card {
  display: flex;
  align-items: center;
  gap: var(--veo-space-3);
  padding: var(--veo-space-3) var(--veo-space-4);
  background-color: var(--veo-bg-surface);
  border-bottom: 1px solid var(--veo-border-default);
  cursor: pointer;
  transition: background-color var(--veo-transition-fast);

  @include focus-visible-ring;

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

  &__subtitle {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: var(--veo-space-0-5) 0 0;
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

  &__source {
    display: flex;
    align-items: center;
    gap: var(--veo-space-1);
  }

  &__source-text {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xxxs);
    color: var(--veo-text-muted);
    text-transform: capitalize;
  }
}
</style>
