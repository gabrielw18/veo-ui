<script setup lang="ts">
import { computed } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'
import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'
import { useVeoLocale } from '@/locale'

import type { ListingCardEmits, ListingCardProps, ListingStatus } from './ListingCard.types'

const props = withDefaults(defineProps<ListingCardProps>(), {
  loading:          false,
  selected:         false,
  hideMedia:        false,
})

const emit = defineEmits<ListingCardEmits>()

defineSlots<{
  media?: () => unknown
  badge?: () => unknown
  meta?: () => unknown
  footer?: () => unknown
  actions?: () => unknown
}>()

const { t } = useVeoLocale()

const statusMap = computed<Record<ListingStatus, { label: string; variant: 'default' | 'green' | 'yellow' | 'red' | 'purple' }>>(() => ({
  active:   { label: t('listingStatus.active'),   variant: 'green'   },
  pending:  { label: t('listingStatus.pending'),   variant: 'yellow'  },
  draft:    { label: t('listingStatus.draft'),     variant: 'default' },
  archived: { label: t('listingStatus.archived'),  variant: 'purple'  },
}))

const statusInfo = computed(() => {
  if (!props.status) return null
  const base = statusMap.value[props.status]
  return { ...base, label: props.statusLabel ?? base.label }
})

const editAriaLabelResolved = computed(() => props.editAriaLabel ?? t('actions.edit'))
const deleteAriaLabelResolved = computed(() => props.deleteAriaLabel ?? t('actions.delete'))

function metaLine(item: NonNullable<ListingCardProps['detailLines']>[number]) {
  if (item.label) return `${item.label}: ${item.value}`
  return item.value
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    emit('click', props.id)
  }
}
</script>

<template>
  <article
    class="veo-listing-card"
    :class="[selected && '-selected', loading && '-loading', hideMedia && '-no-media']"
    role="button"
    tabindex="0"
    :aria-busy="loading || undefined"
    @click="!loading && emit('click', id)"
    @keydown="!loading && onKeydown($event)"
  >
    <div
      v-if="!hideMedia"
      class="veo-listing-card__thumb"
    >
      <slot name="media">
        <img
          v-if="image"
          :src="image"
          :alt="imageAlt ?? title"
          class="veo-listing-card__img"
        />
        <VeoIcon
          v-else
          icon="Gallery"
          :size="40"
          aria-hidden="true"
          class="veo-listing-card__placeholder-icon"
        />
      </slot>

      <div
        v-if="$slots.badge || statusInfo"
        class="veo-listing-card__status"
      >
        <slot name="badge">
          <VeoBadge
            v-if="statusInfo"
            :label="statusInfo.label"
            :variant="statusInfo.variant"
            size="sm"
          />
        </slot>
      </div>
    </div>

    <div class="veo-listing-card__body">
      <div
        v-if="hideMedia && ($slots.badge || statusInfo)"
        class="veo-listing-card__status-inline"
      >
        <slot name="badge">
          <VeoBadge
            v-if="statusInfo"
            :label="statusInfo.label"
            :variant="statusInfo.variant"
            size="sm"
          />
        </slot>
      </div>

      <p class="veo-listing-card__title">{{ title }}</p>

      <div v-if="$slots.meta || (detailLines && detailLines.length)" class="veo-listing-card__meta">
        <slot name="meta">
          <template v-for="(item, i) in detailLines" :key="i">
            <span v-if="i > 0" aria-hidden="true">·</span>
            <span class="veo-listing-card__meta-item">{{ metaLine(item) }}</span>
          </template>
        </slot>
      </div>

      <div class="veo-listing-card__footer-row">
        <slot name="footer">
          <span v-if="price" class="veo-listing-card__price">{{ price }}</span>
        </slot>
      </div>
    </div>

    <div class="veo-listing-card__actions" @click.stop>
      <slot name="actions">
        <VeoButton
          variant="ghost"
          size="sm"
          leading-icon="Pen"
          :aria-label="editAriaLabelResolved"
          @click="emit('edit', id)"
        />
        <VeoButton
          variant="ghost"
          size="sm"
          leading-icon="TrashBinMinimalistic"
          :aria-label="deleteAriaLabelResolved"
          @click="emit('delete', id)"
        />
      </slot>
    </div>
  </article>
</template>

<style lang="scss">
.veo-listing-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: border-color var(--veo-transition-fast);

  @include focus-visible-ring;

  &:hover:not(.-loading) {
    border-color: var(--veo-border-strong);

    .veo-listing-card__actions {
      opacity: 1;
    }
  }

  &.-selected {
    border-color: var(--veo-brand-default);
    box-shadow: 0 0 0 2px rgba(47, 111, 237, 0.2);
  }

  &.-loading {
    cursor: wait;
    opacity: 0.72;
    pointer-events: none;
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

  &__title {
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

  &__meta-item {
    @include truncate;
    max-width: 100%;
  }

  &__footer-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-2);
    min-height: var(--veo-space-6);
  }

  &__price {
    font-family: var(--veo-font-display);
    font-weight: var(--veo-font-weight-black);
    font-size: var(--veo-font-size-xl);
    color: var(--veo-brand-default);
    line-height: 1;
  }

  &__status-inline {
    display: flex;
    margin-bottom: var(--veo-space-2);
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
    padding: var(--veo-space-0-5);

    .veo-button {
      min-width: var(--veo-space-10);
      min-height: var(--veo-space-10);
    }
  }

  &.-no-media {
    .veo-listing-card__actions {
      top: auto;
      bottom: var(--veo-space-2);
      left: auto;
      right: var(--veo-space-2);
    }
  }
}
</style>
