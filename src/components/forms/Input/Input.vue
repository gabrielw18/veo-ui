<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'

import { IMaskComponent } from 'vue-imask'

import { VeoIcon } from '@/components/primitives/Icon'

import type { InputEmits, InputProps } from './Input.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<InputProps>(), {
  state:          'default',
  type:           'text',
  showHelperText: true,
  maskModel:      'masked',
})

const emit = defineEmits<InputEmits>()
const attrs = useAttrs()

const autoId = useId()
const inputId = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-input',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

const hasMask = computed(() => {
  const m = props.mask?.mask
  return !(m === undefined || m === '')
})

function stringifyModel(value: InputProps['modelValue']): string {
  if (value === undefined || value === null) return ''
  return String(value)
}

const imaskBindings = computed(() => {
  const maskOpts = props.mask ?? {}

  switch (props.maskModel) {
    case 'unmasked':
      return {
        ...maskOpts,
        unmasked: stringifyModel(props.modelValue),
        'onUpdate:unmasked': (value: string) => emit('update:modelValue', value),
      }
    case 'typed':
      return {
        ...maskOpts,
        typed: props.modelValue ?? '',
        'onUpdate:typed': (value: string | number) => emit('update:modelValue', value),
      }
    default:
      return {
        ...maskOpts,
        modelValue: stringifyModel(props.modelValue),
        'onUpdate:modelValue': (value: string) => emit('update:modelValue', value),
      }
  }
})

const imaskAttrs = computed(() => ({
  ...attrs,
  ...imaskBindings.value,
  id:          inputId.value,
  type:        props.type,
  placeholder: props.placeholder,
  disabled:    props.disabled,
  class:       ['veo-input__field', attrs.class].flat().filter(Boolean),
}))

function onNativeInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}
</script>

<template>
  <div :class="classList">
    <label
      v-if="label"
      :for="inputId"
      class="veo-input__label"
    >
      {{ label }}
    </label>

    <div class="veo-input__wrapper">
      <IMaskComponent
        v-if="hasMask"
        v-bind="imaskAttrs"
      />

      <input
        v-else
        :id="inputId"
        class="veo-input__field"
        :type="type"
        :placeholder="placeholder"
        :value="stringifyModel(modelValue)"
        :disabled="disabled"
        v-bind="$attrs"
        @input="onNativeInput"
      />

      <span
        v-if="trailingIcon"
        class="veo-input__icon"
        aria-hidden="true"
      >
        <VeoIcon
          :icon="trailingIcon"
          :size="16"
          weight="Linear"
        />
      </span>
    </div>

    <p
      v-if="showHelperText && helperText"
      class="veo-input__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-input {
  display: flex;
  flex-direction: column;
  gap: 4px;

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__wrapper {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 15px;
    height: 44px;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    transition:
      border-color var(--veo-transition-fast),
      box-shadow var(--veo-transition-fast);

    &:focus-within {
      border-color: var(--veo-border-brand);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-brand-default) 18%, transparent);
    }
  }

  &__field {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    @include text-body;
    color: var(--veo-text-primary);

    &:focus,
    &:focus-visible {
      outline: none;
    }

    &::placeholder {
      color: var(--veo-text-disabled);
    }
  }

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--veo-text-muted);
    line-height: 0;
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &.-error {
    .veo-input__wrapper {
      border-color: var(--veo-status-error);

      &:focus-within {
        border-color: var(--veo-status-error);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-status-error) 18%, transparent);
      }
    }

    .veo-input__icon {
      color: var(--veo-status-error);
    }

    .veo-input__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-input__wrapper {
      border-color: var(--veo-status-success);

      &:focus-within {
        border-color: var(--veo-status-success);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-status-success) 18%, transparent);
      }
    }

    .veo-input__icon {
      color: var(--veo-status-success);
    }

    .veo-input__helper {
      color: var(--veo-status-success);
    }
  }

  &.-disabled {
    pointer-events: none;

    .veo-input__wrapper {
      background-color: var(--veo-bg-surface-3);
      border-color: var(--veo-bg-surface-3);
    }

    .veo-input__label {
      color: var(--veo-text-disabled);
    }

    .veo-input__field {
      color: var(--veo-text-disabled);
    }

    .veo-input__icon {
      color: var(--veo-text-disabled);
    }
  }
}
</style>
