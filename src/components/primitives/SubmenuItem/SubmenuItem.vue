<script setup lang="ts">
/**
 * VeoSubmenuItem — Item de submenu (filho indentado do MenuItem)
 *
 * Figma nodes:
 *   Default:  41:120 — text-muted, sem bg
 *   Active:   42:136 — text-brand, bg blue-500/15
 *   Disabled: 41:161 — text-disabled
 *
 * Dimensões Figma: 236×32px | pl-24px
 * Font: Family/Body-UI (DM Sans), Size/xs (12px), Weight/Medium
 */
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'

type SubmenuState = 'Default' | 'Active' | 'Hover' | 'Disabled' | 'Disabled Hover'

const props = withDefaults(
  defineProps<{ label?: string; state?: SubmenuState }>(),
  { label: 'Submenu', state: 'Default' },
)

const emit = defineEmits<{ click: [event: MouseEvent] }>()

const containerCva = cva(
  ['flex items-center h-8 w-full pl-6 rounded-sm cursor-pointer select-none transition-colors duration-150'],
  {
    variants: {
      state: {
        Default:         'hover:bg-bg-surface2',
        Active:          'bg-blue-500/15',
        Hover:           'bg-bg-surface2',
        Disabled:        'cursor-not-allowed pointer-events-none',
        'Disabled Hover':'cursor-not-allowed pointer-events-none',
      },
    },
    defaultVariants: { state: 'Default' },
  },
)

const labelCva = cva(
  ['font-body font-medium text-label-sm leading-[14px] whitespace-nowrap'],
  {
    variants: {
      state: {
        Default:         'text-muted',
        Active:          'text-brand',
        Hover:           'text-secondary',
        Disabled:        'text-disabled',
        'Disabled Hover':'text-disabled',
      },
    },
    defaultVariants: { state: 'Default' },
  },
)

// Bullet 2px — Figma: Ellipse SVG 2×2px
const dotCva = cva(
  ['size-[2px] rounded-full shrink-0'],
  {
    variants: {
      state: {
        Default:         'bg-slate-400',
        Active:          'bg-blue-500',
        Hover:           'bg-slate-500',
        Disabled:        'bg-slate-300',
        'Disabled Hover':'bg-slate-300',
      },
    },
    defaultVariants: { state: 'Default' },
  },
)

type S = VariantProps<typeof containerCva>['state']

const containerClass = computed(() => containerCva({ state: props.state as S }))
const labelClass     = computed(() => labelCva({ state: props.state as S }))
const dotClass       = computed(() => dotCva({ state: props.state as S }))

const isDisabled = computed(() =>
  props.state === 'Disabled' || props.state === 'Disabled Hover',
)

function handleClick(e: MouseEvent) {
  if (!isDisabled.value) emit('click', e)
}
</script>

<template>
  <div
    :class="containerClass"
    :aria-disabled="isDisabled"
    :aria-current="state === 'Active' ? 'page' : undefined"
    role="menuitem"
    @click="handleClick"
  >
    <div class="flex items-center gap-[6px] px-2 py-[6px] rounded-sm w-full">
      <span :class="dotClass" aria-hidden="true" />
      <span :class="labelClass">{{ label }}</span>
    </div>
  </div>
</template>
