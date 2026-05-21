<script setup lang="ts">
import { computed, useId } from 'vue'

import type { TextareaEmits, TextareaProps } from './Textarea.types'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<TextareaProps>(), {
  state:          'default',
  rows:           4,
  resize:         'vertical',
  showHelperText: true,
})

const emit = defineEmits<TextareaEmits>()

const autoId  = useId()
const inputId = computed(() => props.id ?? autoId)

const classList = computed(() => [
  'veo-textarea',
  `-${props.state}`,
  props.disabled && '-disabled',
].filter(Boolean))

const charCount   = computed(() => (props.modelValue ?? '').length)
const hasMaxlength = computed(() => props.maxlength !== undefined)

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLTextAreaElement).value)
}
</script>

<template>
  <div :class="classList">
    <div class="veo-textarea__top">
      <label
        v-if="label"
        :for="inputId"
        class="veo-textarea__label"
      >
        {{ label }}
      </label>
      <span v-if="showCount && hasMaxlength" class="veo-textarea__count">
        {{ charCount }} / {{ maxlength }}
      </span>
    </div>

    <textarea
      :id="inputId"
      v-bind="$attrs"
      class="veo-textarea__field"
      :rows="rows"
      :placeholder="placeholder"
      :value="modelValue"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      :style="{ resize }"
      @input="onInput"
    ></textarea>

    <p
      v-if="showHelperText && helperText"
      class="veo-textarea__helper"
    >
      {{ helperText }}
    </p>
  </div>
</template>

<style lang="scss">
.veo-textarea {
  display: flex;
  flex-direction: column;
  gap: 4px;

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-2);
  }

  &__label {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    cursor: pointer;
  }

  &__count {
    @include text-caption;
    color: var(--veo-text-muted);
  }

  &__field {
    width: 100%;
    box-sizing: border-box;
    padding: 10px 15px;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: var(--veo-bg-surface);
    @include text-body;
    color: var(--veo-text-primary);
    transition: border-color var(--veo-transition-fast);
    font-family: var(--veo-font-body);

    &:focus {
      outline: none;
      border-color: var(--veo-border-strong);
    }

    &::placeholder {
      color: var(--veo-text-muted);
      opacity: 1;
    }
  }

  &__helper {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &.-error {
    .veo-textarea__field {
      border-color: var(--veo-status-error);

      &:focus {
        border-color: var(--veo-status-error);
      }
    }

    .veo-textarea__helper {
      color: var(--veo-status-error);
    }
  }

  &.-success {
    .veo-textarea__field {
      border-color: var(--veo-status-success);
    }

    .veo-textarea__helper {
      color: var(--veo-status-success);
    }
  }

  // — Disabled
  &.-disabled {
    pointer-events: none;

    .veo-textarea__field {
      background-color: var(--veo-bg-surface-3);
      border-color:     var(--veo-bg-surface-3);
      color:            var(--veo-text-disabled);
    }

    .veo-textarea__label { color: var(--veo-text-disabled); }
    .veo-textarea__count { color: var(--veo-text-disabled); }
  }
}
</style>
