<script setup lang="ts">
import { computed, useId } from 'vue'

import { VueDatePicker } from '@vuepic/vue-datepicker'
import { ptBR } from 'date-fns/locale'

import { VeoIcon } from '@/components/primitives/Icon'

import type { DatePickerEmits, DatePickerProps } from './DatePicker.types'

import '@vuepic/vue-datepicker/dist/main.css'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<DatePickerProps>(), {
  state:          'default',
  showHelperText: true,
  format:         undefined,
  enableTime:     false,
  timeOnly:       false,
  range:          false,
})

const emit = defineEmits<DatePickerEmits>()

const autoId = useId()
const fieldId = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-date-picker',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

const pickerConfig = computed(() => ({
  teleport:         true,
  mobileBreakpoint: 640,
}))

const resolvedFormat = computed(() => {
  if (props.format) return props.format
  if (props.timeOnly) return 'HH:mm'
  if (props.enableTime) return 'dd/MM/yyyy HH:mm'
  return 'dd/MM/yyyy'
})

interface TimeModel {
  hours: number
  minutes: number
}

function dateToTimeModel(date: Date | null | undefined): TimeModel | null {
  if (!date) return null
  return { hours: date.getHours(), minutes: date.getMinutes() }
}

function timeModelToDate(model: TimeModel | null): Date | null {
  if (!model) return null
  const date = new Date()
  date.setHours(model.hours, model.minutes, 0, 0)
  return date
}

const pickerModel = computed(() => {
  if (!props.timeOnly) return props.modelValue ?? null
  const value = props.modelValue
  if (Array.isArray(value)) return dateToTimeModel(value[0] ?? null)
  return dateToTimeModel(value as Date | null)
})

const displayFormats = computed(() => ({
  input: resolvedFormat.value,
}))

const timePickerConfig = computed(() => ({
  enableTimePicker: props.enableTime,
  is24:             true,
}))

const autoApply = computed(() => !props.enableTime && !props.timeOnly)

function formatDate(date: Date): string {
  if (props.timeOnly) {
    return date.toLocaleTimeString('pt-BR', {
      hour:   '2-digit',
      minute: '2-digit',
    })
  }
  if (props.enableTime) {
    return date.toLocaleString('pt-BR', {
      day:    '2-digit',
      month:  '2-digit',
      year:   'numeric',
      hour:   '2-digit',
      minute: '2-digit',
    })
  }
  return date.toLocaleDateString('pt-BR')
}

function formatDisplay(value: Date | Date[] | null | undefined): string {
  if (value == null) return ''

  if (Array.isArray(value)) {
    const dates = value.filter((d): d is Date => d instanceof Date)
    if (dates.length === 0) return ''
    if (dates.length === 1) return formatDate(dates[0]!)
    return `${formatDate(dates[0]!)} – ${formatDate(dates[1]!)}`
  }

  return formatDate(value)
}

const displayValue = computed(() => formatDisplay(props.modelValue ?? null))

function onUpdate(value: Date | Date[] | TimeModel | null) {
  if (props.timeOnly) {
    emit('update:modelValue', timeModelToDate(value as TimeModel | null))
    return
  }
  emit('update:modelValue', value as Date | Date[] | null)
}

const triggerIcon = computed(() => (props.timeOnly ? 'Clock' : 'Calendar'))
</script>

<template>
  <div :class="classList">
    <label
      v-if="label"
      :for="fieldId"
      class="veo-date-picker__label"
    >
      {{ label }}
    </label>

    <VueDatePicker
      :model-value="pickerModel"
      :disabled="disabled"
      :range="range && !timeOnly"
      :time-picker="timeOnly"
      :min-date="minDate"
      :max-date="maxDate"
      :formats="displayFormats"
      :locale="ptBR"
      :config="pickerConfig"
      :auto-apply="autoApply"
      :time-config="timePickerConfig"
      class="veo-date-picker__picker"
      @update:model-value="onUpdate"
    >
      <template #trigger>
        <button
          :id="fieldId"
          type="button"
          class="veo-date-picker__trigger"
          :disabled="disabled"
          :aria-label="label || placeholder || (timeOnly ? 'Select time' : 'Select date')"
        >
          <span
            class="veo-date-picker__icon veo-date-picker__icon--leading"
            aria-hidden="true"
          >
            <VeoIcon
              :icon="triggerIcon"
              :size="16"
              weight="Linear"
            />
          </span>
          <span
            class="veo-date-picker__value"
            :class="{ '-placeholder': !displayValue }"
          >
            {{ displayValue || placeholder || (timeOnly ? 'Select time' : 'Select date') }}
          </span>
        </button>
      </template>
    </VueDatePicker>

    <p
      v-if="showHelperText && helperText"
      class="veo-date-picker__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-date-picker {
  display: flex;
  flex-direction: column;
  gap: 4px;

  --dp-font-family: var(--veo-font-body);
  --dp-border-radius: var(--veo-radius-sm);
  --dp-cell-border-radius: var(--veo-radius-xs);
  --dp-common-transition: all var(--veo-transition-fast) ease;
  --dp-button-height: 36px;
  --dp-month-year-row-height: 36px;
  --dp-month-year-row-button-size: 28px;
  --dp-button-icon-height: 18px;
  --dp-cell-size: 36px;
  --dp-cell-padding: 4px;
  --dp-menu-padding: 8px 12px;
  --dp-font-size: var(--veo-font-size-sm);
  --dp-preview-font-size: var(--veo-font-size-sm);
  --dp-time-font-size: var(--veo-font-size-sm);
  --dp-animation-duration: 0.2s;
  --dp-menu-appear-transition-timing: cubic-bezier(0.4, 0, 0.2, 1);
  --dp-transition-timing: ease-out;
  --dp-primary-color: var(--veo-brand-default);
  --dp-primary-text-color: var(--veo-text-on-brand);
  --dp-secondary-color: var(--veo-brand-subtle);
  --dp-border-color: var(--veo-border-default);
  --dp-menu-border-color: var(--veo-border-default);
  --dp-border-color-hover: var(--veo-border-brand);
  --dp-border-color-focus: var(--veo-border-brand);
  --dp-background-color: var(--veo-bg-surface);
  --dp-text-color: var(--veo-text-primary);
  --dp-secondary-text-color: var(--veo-text-muted);
  --dp-icon-color: var(--veo-text-secondary);
  --dp-disabled-color: var(--veo-text-disabled);
  --dp-scroll-bar-background: var(--veo-bg-surface-3);
  --dp-scroll-bar-color: var(--veo-border-strong);
  --dp-success-color: var(--veo-status-success);
  --dp-success-color-disabled: color-mix(in srgb, var(--veo-status-success) 40%, transparent);
  --dp-danger-color: var(--veo-status-error);
  --dp-highlight-color: color-mix(in srgb, var(--veo-brand-default) 12%, transparent);
  --dp-range-between-dates-background-color: var(--veo-brand-subtle);
  --dp-range-between-dates-text-color: var(--veo-text-primary);
  --dp-range-between-border-color: transparent;
  --dp-hover-color: var(--veo-bg-surface-2);
  --dp-hover-text-color: var(--veo-text-primary);
  --dp-hover-icon-color: var(--veo-text-primary);

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__picker {
    width: 100%;
  }

  &__trigger {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    height: 44px;
    padding: 0 15px;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    cursor: pointer;
    text-align: left;
    transition:
      border-color var(--veo-transition-fast),
      box-shadow var(--veo-transition-fast);

    @include focus-visible-ring;

    &:focus-within {
      border-color: var(--veo-border-brand);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-brand-default) 18%, transparent);
    }

    &:disabled {
      cursor: not-allowed;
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

  &__value {
    flex: 1;
    min-width: 0;
    @include text-body;
    color: var(--veo-text-primary);
    @include truncate;

    &.-placeholder {
      color: var(--veo-text-muted);
    }
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
  }

  &.-error {
    .veo-date-picker__trigger {
      border-color: var(--veo-status-error);

      &:focus-within {
        border-color: var(--veo-status-error);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-status-error) 18%, transparent);
      }
    }

    .veo-date-picker__icon {
      color: var(--veo-status-error);
    }

    .veo-date-picker__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-date-picker__trigger {
      border-color: var(--veo-status-success);

      &:focus-within {
        border-color: var(--veo-status-success);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--veo-status-success) 18%, transparent);
      }
    }

    .veo-date-picker__icon {
      color: var(--veo-status-success);
    }

    .veo-date-picker__helper {
      color: var(--veo-status-success);
    }
  }

  &.-disabled {
    pointer-events: none;

    .veo-date-picker__trigger {
      background-color: var(--veo-bg-surface-3);
      border-color: var(--veo-bg-surface-3);
    }

    .veo-date-picker__label {
      color: var(--veo-text-disabled);
    }

    .veo-date-picker__value {
      color: var(--veo-text-disabled);
    }

    .veo-date-picker__icon {
      color: var(--veo-text-disabled);
    }
  }
}
</style>
