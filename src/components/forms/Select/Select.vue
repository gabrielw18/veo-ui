<script setup lang="ts">
import { computed, useId } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'

import type { SelectEmits, SelectProps } from './Select.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SelectProps>(), {
  state:          'default',
  options:        () => [],
  showHelperText: true,
})

const emit = defineEmits<SelectEmits>()

const autoId   = useId()
const inputId  = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-select',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

function onChange(event: Event) {
  const val = (event.target as HTMLSelectElement).value
  emit('update:modelValue', val)
  emit('change', val)
}
</script>

<template>
  <div :class="classList">
    <label
      v-if="label"
      :for="inputId"
      class="veo-select__label"
    >
      {{ label }}
    </label>

    <div class="veo-select__wrapper">
      <select
        :id="inputId"
        v-bind="$attrs"
        class="veo-select__field"
        :value="modelValue as string"
        :disabled="disabled"
        @change="onChange"
      >
        <option v-if="placeholder" value="" disabled selected hidden>
          {{ placeholder }}
        </option>
        <option
          v-for="option in options"
          :key="String(option.value)"
          :value="option.value as string"
          :disabled="option.disabled"
        >
          {{ option.label }}
        </option>
        <slot></slot>
      </select>

      <span class="veo-select__icon" aria-hidden="true">
        <VeoIcon icon="AltArrowDown" :size="14" weight="Bold" />
      </span>
    </div>

    <p
      v-if="showHelperText && helperText"
      class="veo-select__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-select {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-1);

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__wrapper {
    position: relative;
    display: flex;
    align-items: center;
  }

  &__field {
    width: 100%;
    appearance: none;
    height: 44px;
    padding: 0 40px 0 15px;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    @include text-body;
    color: var(--veo-text-primary);
    cursor: pointer;
    transition: border-color var(--veo-transition-fast);

    &:focus {
      outline: none;
      border-color: var(--veo-border-strong);
    }

    option[value=""][disabled] {
      color: var(--veo-text-disabled);
    }
  }

  &__icon {
    position: absolute;
    right: 12px;
    pointer-events: none;
    display: inline-flex;
    color: var(--veo-text-primary);
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &.-error {
    .veo-select__field {
      border-color: var(--veo-status-error);

      &:focus {
        border-color: var(--veo-status-error);
      }
    }

    .veo-select__icon {
      color: var(--veo-status-error);
    }

    .veo-select__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-select__field {
      border-color: var(--veo-status-success);
    }

    .veo-select__icon {
      color: var(--veo-status-success);
    }

    .veo-select__helper {
      color: var(--veo-status-success);
    }
  }

  // — Disabled
  &.-disabled {
    pointer-events: none;

    .veo-select__field {
      background-color: var(--veo-bg-surface-3);
      border-color:     var(--veo-bg-surface-3);
      color:            var(--veo-text-disabled);
    }

    .veo-select__label { color: var(--veo-text-disabled); }
    .veo-select__icon  { color: var(--veo-text-disabled); }
  }
}
</style>
