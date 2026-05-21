<script setup lang="ts">
import { computed, ref, useId, watch } from 'vue'

import { Mask } from 'maska'
import { vMaska } from 'maska/vue'

import { VeoIcon } from '@/components/primitives/Icon'

import type { InputEmits, InputProps } from './Input.types'
import type { MaskaDetail, MaskOptions } from 'maska'


defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<InputProps>(), {
  state:          'default',
  type:           'text',
  showHelperText: true,
})

const emit = defineEmits<InputEmits>()

const autoId = useId()
const inputId = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-input',
  `-${props.state}`,
  props.leadingIcon && '-has-leading',
  props.disabled && '-disabled',
].filter(Boolean))

function stringify(value: InputProps['modelValue']): string {
  return value == null ? '' : String(value)
}

// ── Pattern mask (maska) ───────────────────────────────────────────────────
//
// When `unmasked` is true, the model stores raw digits/letters (no separators).
// The display value must be the masked string, so we derive it from the raw
// value using maska's Mask class. This prevents the Vue reactive cycle from
// overwriting the formatted display with the raw unmasked value.

function applyMask(value: string, pattern: string | string[]): string {
  const patterns = Array.isArray(pattern) ? pattern : [pattern]
  let best = ''
  for (const m of patterns) {
    const result = new Mask({ mask: m }).masked(value)
    if (result.length > best.length) best = result
  }
  return best
}

// maska directive accepts `string | MaskOptions`; arrays must be wrapped.
const maskaDirectiveValue = computed<string | MaskOptions>(() =>
  Array.isArray(props.mask) ? { mask: props.mask } : (props.mask ?? ''),
)

const maskedDisplayValue = computed<string>(() => {
  if (!props.mask) return stringify(props.modelValue)
  return props.unmasked
    ? applyMask(stringify(props.modelValue), props.mask)
    : stringify(props.modelValue)
})

function onMaskaEvent(e: Event) {
  const { masked, unmasked } = (e as CustomEvent<MaskaDetail>).detail
  emit('update:modelValue', props.unmasked ? unmasked : masked)
}

// ── Currency – ATM style (digits fill right-to-left) ──────────────────────
//
// modelValue is centavos as a number (e.g. 9999 = R$ 99,99).
//
// We keep an internal `currencyDisplayRef` instead of a plain computed so that
// the handler can update the displayed value immediately — even when the emitted
// centavos value hasn't changed (e.g. 0 → 0 when the user types letters), which
// would otherwise skip Vue's reactivity and leave invalid chars on screen.

function centsToBrl(cents: number): string {
  if (cents === 0) return ''
  return (cents / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

const currencyDisplayRef = ref(centsToBrl(Number(props.modelValue) || 0))

watch(
  () => props.modelValue,
  (v) => { currencyDisplayRef.value = centsToBrl(Number(v) || 0) },
)

function onCurrencyInput(e: Event) {
  const el = e.target as HTMLInputElement
  const digits = el.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 9)
  const cents = digits ? Number(digits) : 0
  const display = centsToBrl(cents)
  // Synchronously overwrite the DOM value so non-digit chars never appear.
  el.value = display
  currencyDisplayRef.value = display
  emit('update:modelValue', cents)
}

// ── Plain input ────────────────────────────────────────────────────────────
function onNativeInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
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
      <span
        v-if="leadingIcon"
        class="veo-input__icon veo-input__icon--leading"
        aria-hidden="true"
      >
        <VeoIcon
          :icon="leadingIcon"
          :size="16"
          weight="Linear"
        />
      </span>

      <!-- ATM currency -->
      <input
        v-if="currency"
        :id="inputId"
        class="veo-input__field"
        type="text"
        inputmode="decimal"
        :value="currencyDisplayRef"
        :placeholder="placeholder ?? '0,00'"
        :disabled="disabled"
        v-bind="$attrs"
        @input="onCurrencyInput"
      />

      <!-- Pattern mask via maska -->
      <input
        v-else-if="mask"
        :id="inputId"
        v-maska="maskaDirectiveValue"
        class="veo-input__field"
        :type="type"
        :value="maskedDisplayValue"
        :placeholder="placeholder"
        :disabled="disabled"
        v-bind="$attrs"
        @maska="onMaskaEvent"
      />

      <!-- Plain native input -->
      <input
        v-else
        :id="inputId"
        class="veo-input__field"
        :type="type"
        :placeholder="placeholder"
        :value="stringify(modelValue)"
        :disabled="disabled"
        v-bind="$attrs"
        @input="onNativeInput"
      />

      <span
        v-if="trailingIcon"
        class="veo-input__icon veo-input__icon--trailing"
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
      color: var(--veo-text-muted);
      opacity: 1;
    }

    &[type='date'],
    &[type='time'],
    &[type='datetime-local'],
    &[type='month'],
    &[type='week'] {
      &::-webkit-calendar-picker-indicator {
        cursor: pointer;
        opacity: 0.9;
      }
    }
  }

  &__icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    color: var(--veo-text-primary);
    line-height: 0;

    &--leading {
      order: -1;
    }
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

[data-theme='dark'] .veo-input__field {
  &[type='date'],
  &[type='time'],
  &[type='datetime-local'],
  &[type='month'],
  &[type='week'] {
    color-scheme: dark;

    &::-webkit-calendar-picker-indicator {
      cursor: pointer;
      filter: invert(1) brightness(1.1);
      opacity: 0.95;
    }

    &::-webkit-datetime-edit,
    &::-webkit-datetime-edit-fields-wrapper {
      color: var(--veo-text-muted);
    }

    &:focus::-webkit-datetime-edit,
    &:focus::-webkit-datetime-edit-fields-wrapper {
      color: var(--veo-text-primary);
    }
  }
}

[data-theme='light'] .veo-input__field {
  &[type='date'],
  &[type='time'],
  &[type='datetime-local'],
  &[type='month'],
  &[type='week'] {
    color-scheme: light;
  }
}
</style>
