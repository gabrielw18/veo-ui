<script setup lang="ts">
/**
 * VeoMenuItem — Item principal de navegação na sidebar
 *
 * Figma nodes:
 *   Active:  59:333 — bg blue-500/15, active bar 3px azul esq., text-brand
 *   Default: 59:334 — sem bg, text-muted
 *
 * Dimensões Figma: 236×44px | pl-14px pr-12px py-12px
 * Font: Family/Body-UI (DM Sans), Size/sm (14px), Weight/Medium
 * Active bar: 3px × 24px, bg blue/500, rounded-r-md, posição absoluta esq.
 *
 * Uso:
 *   <VeoMenuItem label="Dashboard" icon="dashboard" state="Active" />
 *
 *   <VeoMenuItem label="Portais" icon="portais" :has-submenu="true" :open="open">
 *     <template #badge><VeoBadge label="3 ativos" variant="green" size="sm" /></template>
 *   </VeoMenuItem>
 *
 *   <VeoMenuItem label="Estoque" icon="estoque">
 *     <template #badge><VeoBadge label="47" size="sm" /></template>
 *   </VeoMenuItem>
 */
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import VeoIcon from '../Icon/Icon.vue'

export type MenuItemState = 'Default' | 'Active' | 'Hover' | 'Disabled'

interface Props {
  label:       string
  icon?:       string        // nome semântico ICON_MAP ou direto Solar
  state?:      MenuItemState
  hasSubmenu?: boolean
  open?:       boolean
}

const props = withDefaults(defineProps<Props>(), {
  state:      'Default',
  hasSubmenu: false,
  open:       false,
})

const emit = defineEmits<{ click: [event: MouseEvent] }>()

// Container — Figma: pl-14px pr-12px py-12px rounded-sm
const containerCva = cva(
  [
    'relative flex flex-col items-start w-full',
    'pl-[14px] pr-3 py-3 rounded-sm',
    'cursor-pointer select-none transition-colors duration-150',
  ],
  {
    variants: {
      state: {
        Default:  'hover:bg-bg-surface2',
        Active:   'bg-blue-500/15',
        Hover:    'bg-bg-surface2',
        Disabled: 'opacity-40 cursor-not-allowed pointer-events-none',
      },
    },
    defaultVariants: { state: 'Default' },
  },
)

// Label — Figma: Size/sm (14px), Weight/Medium, color por estado
const labelCva = cva(
  ['font-body font-medium text-body leading-[20px] whitespace-nowrap'],
  {
    variants: {
      state: {
        Default:  'text-muted',
        Active:   'text-brand',
        Hover:    'text-secondary',
        Disabled: 'text-muted',
      },
    },
    defaultVariants: { state: 'Default' },
  },
)

type S = VariantProps<typeof containerCva>['state']

const containerClass = computed(() => containerCva({ state: props.state as S }))
const labelClass     = computed(() => labelCva({ state: props.state as S }))

// Cor do ícone acompanha o texto
const iconColor = computed(() =>
  props.state === 'Active' ? 'var(--tw-text-brand, #2f6fed)' : 'currentColor',
)

function handleClick(e: MouseEvent) {
  if (props.state !== 'Disabled') emit('click', e)
}
</script>

<template>
  <div
    :class="containerClass"
    :aria-current="state === 'Active' ? 'page' : undefined"
    :aria-disabled="state === 'Disabled'"
    :aria-expanded="hasSubmenu ? open : undefined"
    role="menuitem"
    @click="handleClick"
  >
    <!-- Active bar — Figma: 3px × 24px, bg blue/500, rounded-br-md rounded-tr-md -->
    <span
      v-if="state === 'Active'"
      class="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-brand rounded-br-md rounded-tr-md"
      aria-hidden="true"
    />

    <!-- Content row -->
    <div class="flex items-center justify-between w-full max-h-5">

      <!-- Esquerda: ícone + label -->
      <div class="flex items-center gap-2 shrink-0">
        <VeoIcon
          v-if="icon"
          :name="icon"
          :icon="icon"
          :size="17"
          :color="iconColor"
          weight="Linear"
          aria-hidden="true"
        />
        <span :class="labelClass">{{ label }}</span>
      </div>

      <!-- Direita: badge slot + chevron -->
      <div class="flex items-center gap-2 justify-end min-w-[67px]">
        <slot name="badge" />

        <VeoIcon
          v-if="hasSubmenu"
          name="chevronRight"
          :size="16"
          weight="Linear"
          class="text-muted transition-transform duration-200"
          :class="open ? 'rotate-90' : ''"
          aria-hidden="true"
        />
      </div>
    </div>
  </div>
</template>
