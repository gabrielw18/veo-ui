<script setup lang="ts">
import { computed } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'

import type { ThemeCardEmits, ThemeCardProps } from './ThemeCard.types'

const props = withDefaults(defineProps<ThemeCardProps>(), {
  selected: false,
  locked:   false,
})

const emit = defineEmits<ThemeCardEmits>()

const classList = computed(() => [
  'veo-theme-card',
  props.selected && '-selected',
  props.locked   && '-locked',
].filter(Boolean))

function handleSelect() {
  if (!props.locked) emit('select', props.id)
}
</script>

<template>
  <button
    type="button"
    :class="classList"
    :aria-pressed="selected"
    :disabled="locked"
    @click="handleSelect"
  >
    <!-- Color preview -->
    <div class="veo-theme-card__preview" :style="{ backgroundColor: primaryColor }">
      <div
        v-if="accentColor"
        class="veo-theme-card__accent"
        :style="{ backgroundColor: accentColor }"
      ></div>
      <div v-if="locked" class="veo-theme-card__lock">
        <VeoIcon icon="Lock" :size="14" aria-hidden="true" />
      </div>
    </div>

    <!-- Info -->
    <div class="veo-theme-card__body">
      <p class="veo-theme-card__name">{{ name }}</p>
      <p v-if="description" class="veo-theme-card__description">{{ description }}</p>
    </div>

    <!-- Selected indicator -->
    <span v-if="selected" class="veo-theme-card__check" aria-hidden="true">
      <VeoIcon icon="CheckCircle" :size="16" aria-hidden="true" />
    </span>
  </button>
</template>

<style lang="scss">
.veo-theme-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  background-color: var(--veo-bg-surface);
  border: 1.5px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
  overflow: hidden;
  cursor: pointer;
  text-align: left;
  padding: 0;
  transition:
    border-color var(--veo-transition-fast),
    box-shadow   var(--veo-transition-fast);

  &:hover:not(:disabled) {
    border-color: var(--veo-border-strong);
  }

  &.-selected {
    border-color: var(--veo-brand-default);
    box-shadow: 0 0 0 3px var(--veo-brand-subtle);
  }

  &.-locked {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &__preview {
    position: relative;
    height: 64px;
    width: 100%;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    padding: var(--veo-space-2);
  }

  &__accent {
    width: 24px;
    height: 24px;
    border-radius: var(--veo-radius-full);
    border: 2px solid rgba(255, 255, 255, 0.4);
  }

  &__lock {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(0, 0, 0, 0.3);
    color: var(--veo-color-white);
  }

  &__body {
    padding: var(--veo-space-3);
  }

  &__name {
    font-size: var(--veo-font-size-sm);
    font-weight: var(--veo-font-weight-semibold);
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__description {
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-muted);
    margin: var(--veo-space-0-5) 0 0;
  }

  &__check {
    position: absolute;
    top: var(--veo-space-2);
    left: var(--veo-space-2);
    color: var(--veo-color-white);
    display: flex;
    align-items: center;
    justify-content: center;
    width: 20px;
    height: 20px;
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-brand-default);
  }
}
</style>
