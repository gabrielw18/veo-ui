<script setup lang="ts">
import { VeoButton } from '@/components/primitives/Button'
import { VeoIcon } from '@/components/primitives/Icon'

import type { EmptyStateEmits, EmptyStateProps } from './EmptyState.types'

defineProps<EmptyStateProps>()
const emit = defineEmits<EmptyStateEmits>()
</script>

<template>
  <div class="veo-empty-state">
    <span v-if="icon" class="veo-empty-state__icon" aria-hidden="true">
      <VeoIcon :icon="icon" :size="40" variant="muted" />
    </span>
    <slot name="icon"></slot>

    <div class="veo-empty-state__body">
      <p class="veo-empty-state__title">{{ title }}</p>
      <p v-if="description" class="veo-empty-state__description">{{ description }}</p>
    </div>

    <div v-if="actionLabel || $slots.actions" class="veo-empty-state__actions">
      <slot name="actions">
        <VeoButton
          v-if="actionLabel"
          :label="actionLabel"
          variant="secondary"
          size="sm"
          @click="emit('action')"
        />
      </slot>
    </div>
  </div>
</template>

<style lang="scss">
.veo-empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: var(--veo-space-4);
  padding: var(--veo-space-10) var(--veo-space-5);

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 64px;
    height: 64px;
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-bg-surface-2);
  }

  &__body {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-2);
    max-width: 320px;
  }

  &__title {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__description {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &__actions {
    display: flex;
    gap: var(--veo-space-3);
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
