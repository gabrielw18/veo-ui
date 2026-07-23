<script setup lang="ts">
import { computed, toRefs } from 'vue'

import { VeoInput } from '@/components/forms/Input'
import { useVeoLocale } from '@/locale'

import type { SearchInputEmits, SearchInputProps } from './SearchInput.types'

const props = withDefaults(defineProps<SearchInputProps>(), {
  state: 'default',
})

const emit = defineEmits<SearchInputEmits>()

const { t } = useVeoLocale()

const {
  id,
  modelValue,
  label,
  state,
  disabled,
  helperText,
  showHelperText,
  kbd,
} = toRefs(props)

const placeholder = computed(() => props.placeholder ?? t('search.placeholder'))

function onUpdate(value: string | number | null | undefined) {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="veo-search-input">
    <VeoInput
      :id="id"
      :model-value="modelValue"
      type="search"
      :label="label"
      :placeholder="placeholder"
      :state="state"
      :disabled="disabled"
      :helper-text="helperText"
      :show-helper-text="showHelperText"
      leading-icon="Magnifer"
      class="veo-search-input__field"
      @update:model-value="onUpdate"
    />
    <span
      v-if="kbd"
      class="veo-search-input__kbd"
      aria-hidden="true"
    >
      {{ kbd }}
    </span>
  </div>
</template>

<style lang="scss">
.veo-search-input {
  position: relative;
  width: 100%;
  max-width: 400px;

  &__field {
    width: 100%;
  }

  // estilo não é scoped: seletor descendente pela classe raiz, não :deep()
  // classe real do <input> do VeoInput é .veo-input__field (ver Input.vue)
  .veo-input__field {
    padding-right: calc(var(--veo-space-8) + var(--veo-space-2));
  }

  &__kbd {
    position: absolute;
    right: var(--veo-space-3);
    top: 50%;
    transform: translateY(-50%);
    margin-top: calc(var(--veo-space-2) + var(--veo-space-0-5));
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xxxs);
    color: var(--veo-text-muted);
    background: var(--veo-bg-surface-2);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-xs);
    padding: var(--veo-space-0-5) var(--veo-space-1-5);
    letter-spacing: var(--veo-letter-spacing-sm);
    pointer-events: none;
  }

  &:has(.veo-input__label) .veo-search-input__kbd {
    margin-top: calc(var(--veo-space-5) + var(--veo-space-1));
  }
}
</style>
