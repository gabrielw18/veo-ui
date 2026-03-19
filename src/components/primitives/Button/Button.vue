<script setup lang="ts">
/**
 * VeoButton
 *
 * Exemplos:
 *   <VeoButton>Novo Veículo</VeoButton>
 *   <VeoButton variant="secondary" icon-left="filter" size="sm">Filtros</VeoButton>
 *   <VeoButton variant="ghost" icon-only icon-left="delete" />
 *   <VeoButton :loading="true">Publicar</VeoButton>
 *   <VeoButton as="a" href="/estoque" variant="link">Ver todos</VeoButton>
 */
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import VeoIcon from '../Icon/Icon.vue'
import VeoSpinner from '../Spinner/Spinner.vue'
import type { ButtonProps, ButtonEmits } from './Button.types'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant:  'primary',
  size:     'md',
  type:     'button',
  as:       'button',
  disabled: false,
  loading:  false,
  iconOnly: false,
  fullWidth:false,
})

const emit = defineEmits<ButtonEmits>()

const buttonCva = cva(
  [
    'inline-flex items-center justify-center gap-2',
    'font-body font-medium leading-none select-none',
    'rounded-md border transition-all duration-150',
    'focus-visible:outline-none focus-visible:ring-2',
    'focus-visible:ring-blue-500 focus-visible:ring-offset-2',
    'focus-visible:ring-offset-bg-base',
    'disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none',
  ],
  {
    variants: {
      variant: {
        primary:   ['bg-brand border-transparent text-white',
                    'hover:bg-brand-hover active:scale-[0.98]'],
        secondary: ['bg-bg-surface2 border-default text-secondary',
                    'hover:bg-bg-surface3 hover:border-strong active:scale-[0.98]'],
        ghost:     ['bg-transparent border-transparent text-muted',
                    'hover:bg-bg-surface2 hover:text-secondary active:scale-[0.98]'],
        danger:    ['bg-red-600 border-transparent text-white',
                    'hover:bg-red-700 active:scale-[0.98]',
                    'focus-visible:ring-red-500'],
        link:      ['bg-transparent border-transparent text-brand p-0 h-auto',
                    'hover:underline underline-offset-2'],
      },
      size: {
        xs: 'h-7  px-2.5 text-label-xs',
        sm: 'h-8  px-3   text-label-sm',
        md: 'h-[38px] px-4 text-label',
        lg: 'h-11 px-5   text-label-lg',
      },
      iconOnly: {
        true:  '',
        false: '',
      },
      fullWidth: {
        true:  'w-full',
        false: '',
      },
    },
    compoundVariants: [
      { iconOnly: true, size: 'xs', class: 'w-7  px-0' },
      { iconOnly: true, size: 'sm', class: 'w-8  px-0' },
      { iconOnly: true, size: 'md', class: 'w-[38px] px-0' },
      { iconOnly: true, size: 'lg', class: 'w-11 px-0' },
    ],
    defaultVariants: { variant: 'primary', size: 'md', iconOnly: false, fullWidth: false },
  },
)

type CvaProps = VariantProps<typeof buttonCva>

const classes = computed(() =>
  buttonCva({
    variant:   props.variant   as CvaProps['variant'],
    size:      props.size      as CvaProps['size'],
    iconOnly:  props.iconOnly  as CvaProps['iconOnly'],
    fullWidth: props.fullWidth as CvaProps['fullWidth'],
  }),
)

// Tamanho do ícone proporcional ao botão
const iconSize = computed(() => ({ xs: 12, sm: 14, md: 16, lg: 18 }[props.size ?? 'md']))

// Tamanho do spinner
const spinnerSize = computed(() =>
  ({ xs: 'xs', sm: 'sm', md: 'sm', lg: 'md' } as const)[props.size ?? 'md'],
)

const tag = computed(() => props.as)

function handleClick(e: MouseEvent) {
  if (!props.disabled && !props.loading) emit('click', e)
}
</script>

<template>
  <component
    :is="tag"
    :type="as === 'button' ? type : undefined"
    :href="as === 'a' ? href : undefined"
    :disabled="as === 'button' ? (disabled || loading) : undefined"
    :aria-disabled="disabled || loading"
    :aria-busy="loading"
    :class="classes"
    @click="handleClick"
  >
    <!-- Loading spinner (substitui iconLeft) -->
    <VeoSpinner
      v-if="loading"
      :size="spinnerSize"
      class="shrink-0"
      aria-hidden="true"
    />

    <!-- Ícone esquerdo -->
    <VeoIcon
      v-else-if="iconLeft"
      :icon="iconLeft"
      :size="iconSize"
      class="shrink-0"
      aria-hidden="true"
    />

    <!-- Conteúdo -->
    <span v-if="!iconOnly" class="truncate">
      <slot />
    </span>

    <!-- Ícone direito -->
    <VeoIcon
      v-if="iconRight && !loading"
      :icon="iconRight"
      :size="iconSize"
      class="shrink-0"
      aria-hidden="true"
    />
  </component>
</template>
