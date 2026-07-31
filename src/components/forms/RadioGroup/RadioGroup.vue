<script setup lang="ts">
import { computed, useId } from 'vue'

import type { RadioGroupEmits, RadioGroupProps } from './RadioGroup.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<RadioGroupProps>(), {
  orientation:    'vertical',
  disabled:       false,
  state:          'default',
  showHelperText: true,
})

const emit = defineEmits<RadioGroupEmits>()

const groupId = useId()

const classList = computed(() => [
  'veo-radio-group',
  `-${props.state}`,
  props.orientation === 'horizontal' && '-horizontal',
  props.disabled && '-disabled',
].filter(Boolean))

function select(value: string | number) {
  if (props.disabled) return
  emit('update:modelValue', value)
  emit('change', value)
}
</script>

<template>
  <div
    :class="classList"
    role="radiogroup"
    :aria-labelledby="label ? `${groupId}-label` : undefined"
    :aria-invalid="state === 'error' ? 'true' : undefined"
  >
    <p
      v-if="label"
      :id="`${groupId}-label`"
      class="veo-radio-group__label"
    >
      {{ label }}
    </p>

    <div class="veo-radio-group__options">
      <label
        v-for="option in options"
        :key="String(option.value)"
        class="veo-radio-group__option"
        :class="[
          modelValue === option.value && '-checked',
          (option.disabled || disabled) && '-disabled',
        ]"
        @click="!option.disabled && !disabled && select(option.value)"
      >
        <span class="veo-radio-group__control" aria-hidden="true">
          <input
            type="radio"
            class="veo-radio-group__input"
            :name="groupId"
            :value="option.value"
            :checked="modelValue === option.value"
            :disabled="option.disabled || disabled"
            @change="select(option.value)"
          />
          <span class="veo-radio-group__dot"></span>
        </span>
        <span class="veo-radio-group__text">
          <span class="veo-radio-group__option-label">{{ option.label }}</span>
          <span v-if="option.description" class="veo-radio-group__description">{{ option.description }}</span>
        </span>
      </label>
    </div>

    <p
      v-if="showHelperText && helperText"
      class="veo-radio-group__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-radio-group {
  display: flex;
  flex-direction: column;
  gap: 4px;

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__options {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-2);
  }

  &.-horizontal &__options {
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--veo-space-4);
  }

  &__option {
    display: flex;
    align-items: flex-start;
    gap: var(--veo-space-2);
    cursor: pointer;
    user-select: none;

    &.-disabled {
      opacity: 0.4;
      pointer-events: none;
      cursor: not-allowed;
    }
  }

  &__control {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    margin-top: 1px;
  }

  &__input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;

    &:focus-visible ~ .veo-radio-group__dot {
      outline: 2px solid var(--veo-brand-default);
      outline-offset: 2px;
    }
  }

  &__dot {
    box-sizing: border-box;
    width: 18px;
    height: 18px;
    // trava o círculo: sem isso o flex do __control esmaga só a largura e vira oval
    flex: 0 0 18px;
    aspect-ratio: 1;
    border-radius: var(--veo-radius-full);
    border: 1.5px solid var(--veo-border-strong);
    background-color: var(--veo-bg-surface);
    transition:
      background-color var(--veo-transition-fast),
      border-color     var(--veo-transition-fast);
    display: flex;
    align-items: center;
    justify-content: center;

    &::after {
      content: '';
      box-sizing: border-box;
      width: 8px;
      height: 8px;
      flex: 0 0 8px;
      aspect-ratio: 1;
      border-radius: var(--veo-radius-full);
      background-color: var(--veo-color-white);
      opacity: 0;
      transition: opacity var(--veo-transition-fast);
    }
  }

  &__option.-checked &__dot {
    background-color: var(--veo-brand-default);
    border-color:     var(--veo-brand-default);

    &::after { opacity: 1; }
  }

  &__option:not(.-disabled):hover &__dot {
    border-color: var(--veo-brand-default);
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-0-5);
  }

  &__option-label {
    @include text-body;
    color: var(--veo-text-primary);
  }

  &__description {
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &.-error {
    .veo-radio-group__helper {
      color: var(--veo-status-error);
    }

    .veo-radio-group__option.-checked .veo-radio-group__dot {
      background-color: var(--veo-status-error);
      border-color:     var(--veo-status-error);
    }
  }

  &.-success {
    .veo-radio-group__helper {
      color: var(--veo-status-success);
    }

    .veo-radio-group__option.-checked .veo-radio-group__dot {
      background-color: var(--veo-status-success);
      border-color:     var(--veo-status-success);
    }
  }

  &.-disabled {
    opacity: 0.4;
    pointer-events: none;
  }
}
</style>
