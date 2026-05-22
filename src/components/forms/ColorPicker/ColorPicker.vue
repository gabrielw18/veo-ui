<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'

import type { ColorPickerEmits, ColorPickerProps } from './ColorPicker.types'

defineOptions({ inheritAttrs: false })

const HEX_PATTERN = /^#([0-9A-Fa-f]{6})$/

const props = withDefaults(defineProps<ColorPickerProps>(), {
  modelValue:     '#2F6FED',
  state:          'default',
  presets:        () => [],
  showHelperText: true,
})

const emit = defineEmits<ColorPickerEmits>()

const autoId = useId()
const fieldId = computed(() => props.id ?? autoId)
const nativeInputRef = ref<HTMLInputElement | null>(null)
const textValue = ref(normalizeHex(props.modelValue))

watch(
  () => props.modelValue,
  (value) => { textValue.value = normalizeHex(value) },
)

const classList = computed(() => [
  'veo-color-picker',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

function normalizeHex(value: string | undefined): string {
  if (!value) return '#000000'
  const trimmed = value.trim()
  if (HEX_PATTERN.test(trimmed)) return trimmed.toUpperCase()
  const withHash = trimmed.startsWith('#') ? trimmed : `#${trimmed}`
  if (HEX_PATTERN.test(withHash)) return withHash.toUpperCase()
  return '#000000'
}

const swatchColor = computed(() => normalizeHex(props.modelValue))

function emitValue(value: string) {
  const normalized = normalizeHex(value)
  textValue.value = normalized
  emit('update:modelValue', normalized)
}

function onTextInput(event: Event) {
  textValue.value = (event.target as HTMLInputElement).value
}

function onTextBlur() {
  if (HEX_PATTERN.test(textValue.value.trim()) || HEX_PATTERN.test(`#${textValue.value.trim()}`)) {
    emitValue(textValue.value)
  } else {
    textValue.value = swatchColor.value
  }
}

function onNativeChange(event: Event) {
  emitValue((event.target as HTMLInputElement).value)
}

function openNativePicker() {
  if (!props.disabled) nativeInputRef.value?.click()
}

function selectPreset(color: string) {
  if (!props.disabled) emitValue(color)
}
</script>

<template>
  <div :class="classList">
    <label
      v-if="label"
      :for="fieldId"
      class="veo-color-picker__label"
    >
      {{ label }}
    </label>

    <div class="veo-color-picker__row">
      <button
        type="button"
        class="veo-color-picker__swatch"
        :style="{ backgroundColor: swatchColor }"
        :disabled="disabled"
        :aria-label="label ? `Pick ${label}` : 'Pick color'"
        @click="openNativePicker"
      ></button>
      <input
        ref="nativeInputRef"
        type="color"
        class="veo-color-picker__native"
        :value="swatchColor"
        :disabled="disabled"
        tabindex="-1"
        @change="onNativeChange"
      />
      <input
        :id="fieldId"
        type="text"
        class="veo-color-picker__input"
        :value="textValue"
        :disabled="disabled"
        maxlength="7"
        spellcheck="false"
        autocomplete="off"
        @input="onTextInput"
        @blur="onTextBlur"
      />
    </div>

    <div
      v-if="presets.length"
      class="veo-color-picker__presets"
      role="listbox"
      :aria-label="label ? `${label} presets` : 'Color presets'"
    >
      <button
        v-for="color in presets"
        :key="color"
        type="button"
        role="option"
        class="veo-color-picker__preset"
        :class="{ '-selected': swatchColor === normalizeHex(color) }"
        :style="{ backgroundColor: normalizeHex(color) }"
        :aria-selected="swatchColor === normalizeHex(color)"
        :aria-label="color"
        :disabled="disabled"
        @click="selectPreset(color)"
      ></button>
    </div>

    <p
      v-if="showHelperText && helperText"
      class="veo-color-picker__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-color-picker {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-2);

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__row {
    display: flex;
    align-items: center;
    gap: var(--veo-space-3);
  }

  &__swatch {
    flex-shrink: 0;
    width: var(--veo-space-10);
    height: var(--veo-space-10);
    padding: 0;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    cursor: pointer;
    transition: box-shadow var(--veo-transition-fast);

    @include focus-visible-ring;

    &:hover:not(:disabled) {
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-brand-default) 18%, transparent);
    }
  }

  &__native {
    @include sr-only;
  }

  &__input {
    flex: 1;
    min-width: 0;
    height: 44px;
    padding: 0 var(--veo-space-4);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    @include text-body;
    font-family: var(--veo-font-mono);
    color: var(--veo-text-primary);
    transition:
      border-color var(--veo-transition-fast),
      box-shadow var(--veo-transition-fast);

    @include focus-visible-ring;

    &:focus {
      border-color: var(--veo-border-brand);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-brand-default) 18%, transparent);
    }

    &:disabled {
      background-color: var(--veo-bg-surface-3);
      color: var(--veo-text-disabled);
      cursor: not-allowed;
    }
  }

  &__presets {
    display: flex;
    flex-wrap: wrap;
    gap: var(--veo-space-2);
  }

  &__preset {
    width: var(--veo-space-6);
    height: var(--veo-space-6);
    padding: 0;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-xs);
    cursor: pointer;
    transition:
      box-shadow var(--veo-transition-fast),
      border-color var(--veo-transition-fast);

    @include focus-visible-ring;

    &.-selected {
      border-color: var(--veo-brand-default);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--veo-brand-default) 25%, transparent);
    }

    &:hover:not(:disabled) {
      border-color: var(--veo-border-strong);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.4;
    }
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &.-error {
    .veo-color-picker__input {
      border-color: var(--veo-status-error);
    }

    .veo-color-picker__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-color-picker__input {
      border-color: var(--veo-status-success);
    }

    .veo-color-picker__helper {
      color: var(--veo-status-success);
    }
  }

  &.-disabled {
    pointer-events: none;
    opacity: 0.6;

    .veo-color-picker__label {
      color: var(--veo-text-disabled);
    }
  }
}
</style>
