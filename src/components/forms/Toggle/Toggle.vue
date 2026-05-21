<script setup lang="ts">
import { computed, useId } from 'vue'

import type { ToggleEmits, ToggleProps } from './Toggle.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ToggleProps>(), {
  modelValue:     false,
  state:          'default',
  showHelperText: true,
})

const emit = defineEmits<ToggleEmits>()

const autoId = useId()
const inputId = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-toggle',
  `-${props.state}`,
  props.disabled && '-disabled',
  props.modelValue && '-checked',
].filter(Boolean))

function onChange(event: Event) {
  const val = (event.target as HTMLInputElement).checked
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<template>
  <div :class="classList">
    <label class="veo-toggle__row" :for="inputId">
      <input
        :id="inputId"
        v-bind="$attrs"
        class="veo-toggle__input"
        type="checkbox"
        role="switch"
        :checked="modelValue"
        :disabled="disabled"
        :aria-checked="modelValue"
        @change="onChange"
      />
      <span class="veo-toggle__track" aria-hidden="true">
        <span class="veo-toggle__thumb"></span>
      </span>
      <span v-if="label || $slots.default" class="veo-toggle__label">
        <slot>{{ label }}</slot>
      </span>
    </label>

    <p
      v-if="showHelperText && helperText"
      class="veo-toggle__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-toggle {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-start;

  &__row {
    display: inline-flex;
    align-items: center;
    gap: var(--veo-space-3);
    cursor: pointer;
    user-select: none;
  }

  &__input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;

    &:focus-visible ~ .veo-toggle__track {
      outline: 2px solid var(--veo-brand-default);
      outline-offset: 2px;
    }
  }

  &__track {
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 36px;
    height: 20px;
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-border-strong);
    transition: background-color var(--veo-transition-fast);
    flex-shrink: 0;
  }

  &__thumb {
    position: absolute;
    left: 3px;
    width: 14px;
    height: 14px;
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-color-white);
    transition: transform var(--veo-transition-fast);
    @include elevation('sm');
  }

  &__label {
    @include text-body;
    color: var(--veo-text-primary);
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &.-checked &__track {
    background-color: var(--veo-brand-default);
  }

  &.-checked &__thumb {
    transform: translateX(16px);
    background-color: var(--veo-text-on-brand);
  }

  &.-disabled {
    opacity: 0.4;
    pointer-events: none;
    cursor: not-allowed;

    .veo-toggle__row {
      cursor: not-allowed;
    }
  }

  &:not(.-disabled) .veo-toggle__row:hover .veo-toggle__track {
    opacity: 0.85;
  }

  &.-error {
    .veo-toggle__helper {
      color: var(--veo-status-error);
    }

    &.-checked .veo-toggle__track {
      background-color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-toggle__helper {
      color: var(--veo-status-success);
    }

    &.-checked .veo-toggle__track {
      background-color: var(--veo-status-success);
    }
  }
}
</style>
