<script setup lang="ts">
import type { DiffField, DiffProps } from './Diff.types'

const props = withDefaults(defineProps<DiffProps>(), {
  editable: false,
})

const emit = defineEmits<{
  'update:values': [Record<string, string>]
}>()

function isChanged(field: DiffField) {
  return String(field.before ?? '') !== String(field.after ?? '')
}

function isNumericDiff(field: DiffField) {
  return typeof field.before === 'number' && typeof field.after === 'number'
}

function delta(field: DiffField) {
  if (!isNumericDiff(field)) return null
  const diff = (field.after as number) - (field.before as number)
  return diff >= 0 ? `+${diff}` : `${diff}`
}

function currentValue(field: DiffField) {
  const fromValues = props.values?.[field.key]
  if (fromValues !== undefined) return fromValues
  return field.after != null ? String(field.after) : ''
}

function onInput(field: DiffField, event: Event) {
  const target = event.target as HTMLInputElement | HTMLTextAreaElement
  emit('update:values', { ...(props.values ?? {}), [field.key]: target.value })
}
</script>

<template>
  <div class="veo-diff">
    <div class="veo-diff__column">
      <span class="veo-diff__header">Antes</span>

      <div v-for="field in fields" :key="`before-${field.key}`" class="veo-diff__row">
        <span class="veo-diff__label">{{ field.label }}</span>
        <p class="veo-diff__value -before">{{ field.before ?? '—' }}</p>
      </div>
    </div>

    <div class="veo-diff__column">
      <span class="veo-diff__header -after">{{ editable ? 'Proposto' : 'Depois' }}</span>

      <div v-for="field in fields" :key="`after-${field.key}`" class="veo-diff__row">
        <span class="veo-diff__label">{{ field.label }}</span>

        <template v-if="editable">
          <textarea
            v-if="field.input === 'textarea'"
            class="veo-diff__input"
            rows="4"
            :value="currentValue(field)"
            @input="onInput(field, $event)"
          ></textarea>
          <input
            v-else
            type="text"
            class="veo-diff__input"
            :value="currentValue(field)"
            @input="onInput(field, $event)"
          />
        </template>

        <p
          v-else
          class="veo-diff__value -after"
          :class="isChanged(field) && '-changed'"
        >
          {{ field.after ?? '—' }}
          <span v-if="isNumericDiff(field)" class="veo-diff__delta">{{ delta(field) }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.veo-diff {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  &__column {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
  }

  &__header {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--veo-text-disabled);

    &.-after {
      color: var(--veo-status-success);
    }
  }

  &__row {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__label {
    @include text-caption-small;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--veo-text-disabled);
  }

  &__value {
    margin: 0;
    padding: 10px 12px;
    border: 1px solid var(--veo-border-default);
    border-radius: 8px;
    background: var(--veo-bg-surface-2);
    font-size: 13px;
    line-height: 1.5;
    color: var(--veo-text-secondary);

    &.-after {
      color: var(--veo-text-primary);

      &.-changed {
        font-weight: 600;
      }
    }
  }

  &__delta {
    display: inline-block;
    margin-left: 6px;
    color: var(--veo-text-on-brand);
    background: var(--veo-accent-default);
    border-radius: 999px;
    padding: 0 8px;
    font-size: 11px;
  }

  &__input {
    box-sizing: border-box;
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #B7EB8C;
    border-radius: 8px;
    background: var(--veo-accent-subtle);
    font-size: 13px;
    line-height: 1.5;
    color: var(--veo-text-primary);
    outline: none;
    font-family: inherit;
    resize: vertical;
  }
}
</style>
