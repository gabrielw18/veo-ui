<script setup lang="ts">
/**
 * VeoInput
 *
 * Exemplos:
 *   <VeoInput v-model="nome" label="Nome" placeholder="João Silva" />
 *   <VeoInput v-model="busca" icon-left="search" placeholder="Buscar veículo..." />
 *   <VeoInput v-model="email" type="email" error="E-mail inválido" />
 */
import { computed, useId } from 'vue'
import VeoIcon from '../Icon/Icon.vue'
import type { InputProps, InputEmits } from './Input.types'

const props = withDefaults(defineProps<InputProps>(), {
  type:     'text',
  size:     'md',
  disabled: false,
  readonly: false,
  required: false,
  filled:   false,
})

const emit = defineEmits<InputEmits>()

// ID único para acessibilidade (label + input vinculados)
const inputId = useId()

const hasError = computed(() => !!props.error)

// Classes do wrapper do input (borda, fundo, tamanho)
const wrapperClass = computed(() => {
  const base = [
    'flex items-center gap-2 w-full rounded-md',
    'border transition-colors duration-150',
    'focus-within:ring-2 focus-within:ring-blue-500/25',
    'focus-within:border-brand',
  ]

  if (hasError.value) {
    base.push('border-status-error focus-within:ring-red-500/25 focus-within:border-status-error')
  } else if (props.filled) {
    base.push('bg-bg-surface3 border-transparent')
  } else {
    base.push('bg-bg-surface border-default hover:border-strong')
  }

  if (props.disabled) base.push('opacity-40 cursor-not-allowed')

  return base
})

const sizeClass = computed(() => ({
  sm: 'h-8  px-2.5 text-label-sm',
  md: 'h-[38px] px-3 text-label',
  lg: 'h-11 px-4 text-label-lg',
}[props.size ?? 'md']))

const iconSize = computed(() => ({ sm: 14, md: 16, lg: 18 }[props.size ?? 'md']))

function onInput(e: Event) {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="flex flex-col gap-1.5 w-full">
    <!-- Label -->
    <label
      v-if="label"
      :for="inputId"
      class="text-label font-medium text-secondary"
    >
      {{ label }}
      <span v-if="required" class="text-status-error ml-0.5" aria-hidden="true">*</span>
    </label>

    <!-- Input wrapper -->
    <div :class="[wrapperClass, sizeClass]">
      <!-- Ícone esquerdo -->
      <VeoIcon
        v-if="iconLeft"
        :icon="iconLeft"
        :size="iconSize"
        class="text-muted shrink-0"
        aria-hidden="true"
      />

      <!-- Input nativo -->
      <input
        :id="inputId"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-describedby="(error || hint) ? `${inputId}-help` : undefined"
        :aria-invalid="hasError"
        class="flex-1 min-w-0 bg-transparent text-primary placeholder:text-muted
               focus:outline-none disabled:cursor-not-allowed"
        @input="onInput"
        @focus="emit('focus', $event)"
        @blur="emit('blur', $event)"
        @change="emit('change', $event)"
      />

      <!-- Ícone direito -->
      <VeoIcon
        v-if="iconRight"
        :icon="iconRight"
        :size="iconSize"
        class="text-muted shrink-0"
        aria-hidden="true"
      />
    </div>

    <!-- Hint ou erro -->
    <p
      v-if="error || hint"
      :id="`${inputId}-help`"
      class="text-body-xs"
      :class="hasError ? 'text-status-error' : 'text-muted'"
    >
      {{ error ?? hint }}
    </p>
  </div>
</template>
