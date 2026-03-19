<script setup lang="ts">
/**
 * VeoIcon — wrapper sobre @solar-icons/vue
 *
 * Dois modos de uso:
 *   1. name (semântico): <VeoIcon name="dashboard" />
 *   2. icon (direto):    <VeoIcon icon="Widget5" weight="Bold" />
 *
 * O weight padrão é 'Linear' para toda a UI.
 * Usar 'Bold' apenas em estados ativos ou elementos de destaque.
 */
import { computed, defineAsyncComponent, type Component } from 'vue'
import { ICON_MAP, type IconProps, type IconName } from './Icon.types'

const props = withDefaults(defineProps<IconProps>(), {
  size:     16,
  weight:   'Linear',
  color:    'currentColor',
  mirrored: false,
})

// Resolve: icon > name > null
const solarName = computed<string | null>(() => {
  if (props.icon) return props.icon
  if (props.name && props.name in ICON_MAP) {
    return ICON_MAP[props.name as IconName]
  }
  return null
})

/**
 * Import dinâmico garante tree-shaking correto.
 * Apenas os ícones usados no código entram no bundle.
 */
const SolarIcon = computed<Component | null>(() => {
  const name = solarName.value
  if (!name) return null

  return defineAsyncComponent(async () => {
    try {
      const mod = await import('@solar-icons/vue')
      const component = (mod as Record<string, unknown>)[name]
      if (!component) {
        if (import.meta.env.DEV) {
          console.warn(`[VeoIcon] Ícone "${name}" não encontrado em @solar-icons/vue`)
        }
        return { template: `<span style="display:inline-block;width:${props.size}px;height:${props.size}px;" />` }
      }
      return component as Component
    } catch {
      return { template: `<span style="display:inline-block;width:${props.size}px;height:${props.size}px;" />` }
    }
  })
})
</script>

<template>
  <component
    :is="SolarIcon"
    v-if="SolarIcon"
    :size="size"
    :weight="weight"
    :color="color"
    :mirrored="mirrored"
    aria-hidden="true"
    focusable="false"
  />
  <span
    v-else
    :style="`display:inline-block;width:${size}px;height:${size}px;flex-shrink:0;`"
    aria-hidden="true"
  />
</template>
