<script setup lang="ts">
/**
 * VeoCard — Card padrão do Figma (node 69:316)
 *
 * Estrutura Figma:
 *   - Header: título (Body SemiBold, 14px) + ação opcional (Body xs, text-brand)
 *   - Content: slot padrão
 *   - Color bar: 2px gradiente no rodapé (opcional)
 *
 * Figma tokens:
 *   bg: Backgrounds/bg-surface (#ffffff)
 *   border: Borders/border-default (#e2e8f4)
 *   radius: Radius/md (8px)
 *   Color bar: gradient green/500 → green/400
 *
 * Uso:
 *   <VeoCard title="Últimos veículos" action="Ver todos →">
 *     <p>conteúdo</p>
 *   </VeoCard>
 *
 *   <VeoCard title="Leads" color-bar="amber">
 *     <p>conteúdo</p>
 *   </VeoCard>
 */

type ColorBarVariant = 'brand' | 'green' | 'amber' | 'red' | 'cyan' | 'none'

interface Props {
  title?:      string
  action?:     string     // texto da ação no canto direito
  colorBar?:   ColorBarVariant
  noPadding?:  boolean    // remove padding do content slot
}

const props = withDefaults(defineProps<Props>(), {
  colorBar:  'none',
  noPadding: false,
})

const emit = defineEmits<{ action: [] }>()

// Gradientes do color bar — Figma: bg-gradient-to-r
const colorBarMap: Record<ColorBarVariant, string> = {
  brand:  'bg-gradient-to-r from-blue-600 to-blue-400',
  green:  'bg-gradient-to-r from-green-500 to-green-400',  // Figma: from #16a34a to #34d399
  amber:  'bg-gradient-to-r from-amber-600 to-amber-400',
  red:    'bg-gradient-to-r from-red-700 to-red-400',
  cyan:   'bg-gradient-to-r from-cyan-600 to-cyan-400',
  none:   '',
}
</script>

<template>
  <div
    class="flex flex-col items-start w-full overflow-hidden
           bg-bg-surface border border-default rounded-md"
  >
    <!-- Header — Figma: px-16px py-20px, border-b -->
    <div
      v-if="title || $slots.header"
      class="flex items-center justify-between w-full
             px-4 py-5 border-b border-default shrink-0"
    >
      <slot name="header">
        <span class="font-body font-semibold text-body text-primary leading-[20px]">
          {{ title }}
        </span>
      </slot>

      <button
        v-if="action"
        class="font-body text-body-xs text-brand hover:opacity-75 transition-opacity
               bg-transparent border-none cursor-pointer shrink-0"
        type="button"
        @click="emit('action')"
      >
        {{ action }}
      </button>
    </div>

    <!-- Content slot -->
    <div
      class="flex flex-col items-start w-full flex-1"
      :class="noPadding ? '' : 'px-4 py-5'"
    >
      <slot />
    </div>

    <!-- Color bar — Figma: h-2px, gradient, rodapé do card -->
    <div
      v-if="colorBar !== 'none'"
      class="h-[2px] w-full shrink-0"
      :class="colorBarMap[colorBar]"
      aria-hidden="true"
    />
  </div>
</template>
