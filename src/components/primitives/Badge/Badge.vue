<script setup lang="ts">
/**
 * VeoBadge — Badge e Badge Small do Figma
 *
 * Figma nodes:
 *   Badge (md):       69:312 — Size/xxs (11px), JetBrains Mono, Radius/lg
 *   Badge Small (sm): 24:554 — Size/xxxs (9px), JetBrains Mono, Radius/lg
 *
 * Exemplos:
 *   <VeoBadge label="47" />
 *   <VeoBadge label="3 ativos" variant="green" />
 *   <VeoBadge label="5 novos" variant="amber" />
 *   <VeoBadge label="ON" variant="green" dot size="sm" />
 *   <VeoBadge label="Publicado" variant="green" size="sm" />
 */
import { computed } from 'vue'
import { cva, type VariantProps } from 'class-variance-authority'
import VeoIcon from '../Icon/Icon.vue'
import type { BadgeProps } from './Badge.types'

const props = withDefaults(defineProps<BadgeProps>(), {
  variant: 'brand',
  size:    'md',
  dot:     false,
})

/**
 * Classes Tailwind mapeadas dos tokens Figma:
 *
 * brand:  bg-blue-500/15  border-border-brand  text-brand
 * green:  bg-green-500/15 border-green-500     text-green-500
 * amber:  bg-amber-400/15 border-amber-400     text-amber-400
 *
 * Figma Radius/lg = 12px = rounded-lg
 * Figma Size/xxs  = 11px = text-mono-xs
 * Figma Size/xxxs = 9px  = text-mono-xxs
 */
const badgeCva = cva(
  [
    'inline-flex items-center justify-center gap-[2px]',
    'overflow-hidden border border-solid',
    'font-mono font-regular whitespace-nowrap leading-none',
    'rounded-lg', // Figma: Radius/lg = 12px
  ],
  {
    variants: {
      variant: {
        brand:  'bg-blue-500/15 border-border-brand text-brand',
        green:  'bg-green-500/15 border-green-500 text-green-500 dark:border-green-400 dark:text-green-400',
        amber:  'bg-amber-400/15 border-amber-400 text-amber-400',
        red:    'bg-red-600/15 border-red-600 text-red-600 dark:border-red-400 dark:text-red-400',
        purple: 'bg-purple-600/15 border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400',
        gray:   'bg-bg-surface3 border-default text-muted',
      },
      size: {
        md: 'px-[6px] py-[2px] text-mono-xs',   // Figma: Caption  (Size/xxs  = 11px)
        sm: 'px-[6px] py-[2px] text-mono-xxs',  // Figma: Caption Small (Size/xxxs = 9px)
      },
    },
    defaultVariants: { variant: 'brand', size: 'md' },
  },
)

type CvaProps = VariantProps<typeof badgeCva>

const classes = computed(() =>
  badgeCva({
    variant: props.variant as CvaProps['variant'],
    size:    props.size    as CvaProps['size'],
  }),
)

// Cor do dot mapeada por variante
const dotColorMap: Record<string, string> = {
  brand:  'bg-blue-500',
  green:  'bg-green-500 dark:bg-green-400',
  amber:  'bg-amber-400',
  red:    'bg-red-600 dark:bg-red-400',
  purple: 'bg-purple-600 dark:bg-purple-400',
  gray:   'bg-slate-400',
}
</script>

<template>
  <div :class="classes">
    <!-- Bullet 2px — Figma: Bullet node nos badges de status -->
    <span
      v-if="dot"
      class="size-[2px] rounded-full shrink-0"
      :class="dotColorMap[variant ?? 'brand']"
      aria-hidden="true"
    />

    <!-- Ícone Solar opcional -->
    <VeoIcon
      v-if="icon"
      :icon="icon"
      :size="size === 'sm' ? 10 : 12"
      aria-hidden="true"
    />

    <!-- Label ou slot -->
    <span v-if="label">{{ label }}</span>
    <slot v-else />
  </div>
</template>
