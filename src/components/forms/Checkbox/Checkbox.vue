<script setup lang="ts">
import { computed, useId } from 'vue'

import type { CheckboxEmits, CheckboxProps } from './Checkbox.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue:     false,
  indeterminate:  false,
  state:          'default',
  showHelperText: true,
})

const emit = defineEmits<CheckboxEmits>()

const autoId = useId()
const inputId = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-checkbox',
  `-${props.state}`,
  props.disabled && '-disabled',
  props.indeterminate && '-indeterminate',
].filter(Boolean))

const model = computed({
  get() {
    return props.modelValue
  },
  set(val) {
    emit('update:modelValue', val as boolean | unknown[])
    emit('change', val as boolean | unknown[])
  },
})
</script>

<template>
  <div :class="classList">
    <label class="veo-checkbox__row" :for="inputId">
      <input
        :id="inputId"
        v-bind="$attrs"
        v-model="model"
        class="veo-checkbox__input"
        type="checkbox"
        :value="value"
        :disabled="disabled"
        :indeterminate="indeterminate"
      />
      <span class="veo-checkbox__box" aria-hidden="true">
        <svg
          v-if="indeterminate"
          class="veo-checkbox__mark"
          viewBox="0 0 12 12"
          fill="none"
        >
          <line x1="2" y1="6" x2="10" y2="6" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
        </svg>
        <svg
          v-else
          class="veo-checkbox__mark"
          viewBox="0 0 12 12"
          fill="none"
        >
          <polyline points="2,6 5,9 10,3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <span v-if="label || $slots.default" class="veo-checkbox__label">
        <slot>{{ label }}</slot>
      </span>
    </label>

    <p
      v-if="showHelperText && helperText"
      class="veo-checkbox__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-checkbox {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-start;

  &__row {
    display: inline-flex;
    align-items: center;
    gap: var(--veo-space-2);
    cursor: pointer;
    user-select: none;
  }

  &__input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;

    &:focus-visible ~ .veo-checkbox__box {
      outline: 2px solid var(--veo-brand-default);
      outline-offset: 2px;
    }

    &:checked ~ .veo-checkbox__box,
    &:indeterminate ~ .veo-checkbox__box {
      background-color: var(--veo-brand-default);
      border-color:     var(--veo-brand-default);
    }

    &:checked ~ .veo-checkbox__box .veo-checkbox__mark,
    &:indeterminate ~ .veo-checkbox__box .veo-checkbox__mark {
      opacity: 1;
      color: var(--veo-text-on-brand);
    }
  }

  &__box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: var(--veo-radius-xxs);
    border: 1.5px solid var(--veo-border-strong);
    background-color: var(--veo-bg-surface);
    transition:
      background-color var(--veo-transition-fast),
      border-color     var(--veo-transition-fast);
    flex-shrink: 0;
  }

  &__mark {
    width: 12px;
    height: 12px;
    opacity: 0;
    transition:
      opacity var(--veo-transition-fast),
      color var(--veo-transition-fast);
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

  &.-disabled {
    opacity: 0.4;
    pointer-events: none;
    cursor: not-allowed;

    .veo-checkbox__row {
      cursor: not-allowed;
    }
  }

  &:not(.-disabled) .veo-checkbox__row:hover .veo-checkbox__box {
    border-color: var(--veo-brand-default);
  }

  &.-error {
    .veo-checkbox__helper {
      color: var(--veo-status-error);
    }

    .veo-checkbox__input:checked ~ .veo-checkbox__box,
    .veo-checkbox__input:indeterminate ~ .veo-checkbox__box {
      background-color: var(--veo-status-error);
      border-color:     var(--veo-status-error);
    }

    .veo-checkbox__input:checked ~ .veo-checkbox__box .veo-checkbox__mark,
    .veo-checkbox__input:indeterminate ~ .veo-checkbox__box .veo-checkbox__mark {
      color: var(--veo-color-white);
    }
  }

  &.-success {
    .veo-checkbox__helper {
      color: var(--veo-status-success);
    }

    .veo-checkbox__input:checked ~ .veo-checkbox__box,
    .veo-checkbox__input:indeterminate ~ .veo-checkbox__box {
      background-color: var(--veo-status-success);
      border-color:     var(--veo-status-success);
    }

    .veo-checkbox__input:checked ~ .veo-checkbox__box .veo-checkbox__mark,
    .veo-checkbox__input:indeterminate ~ .veo-checkbox__box .veo-checkbox__mark {
      color: var(--veo-color-white);
    }
  }
}
</style>
