<script setup lang="ts">
import { computed } from 'vue'

// @solar-icons/vue 2.x exporta cada ícone como `<Nome>Icon` (dinâmico, com
// prop `weight` para trocar de estilo em runtime) a partir do subpath `/dynamic`.
// O barrel raiz do pacote não expõe mais os ícones individualmente.
import * as SolarIcons from '@solar-icons/vue/dynamic'

import type { IconProps } from './Icon.types'
import type { Component } from 'vue'

const props = withDefaults(defineProps<IconProps>(), {
  variant: 'default',
  weight:  'Bold',
  size:    20,
})

const classList      = computed(() => [`-${props.variant}`])
const iconComponent  = computed(() => props.icon ? (SolarIcons as Record<string, Component>)[`${props.icon}Icon`] : null)
</script>

<template>
  <span class="veo-icon" :class="classList">
    <component
      :is="iconComponent"
      v-if="iconComponent"
      :size="size"
      :weight="weight"
      aria-hidden="true"
    />
    <slot v-else></slot>
  </span>
</template>

<style lang="scss">
.veo-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  line-height: 0;

  &.-default { color: var(--veo-text-primary); }
  &.-muted   { color: var(--veo-text-secondary); }
  &.-blue    { color: var(--veo-brand-default); }
  &.-green   { color: var(--veo-status-success); }
  &.-amber   { color: var(--veo-status-warning); }
  &.-red     { color: var(--veo-status-error); }
  &.-purple  { color: var(--veo-color-purple-600); }
}
</style>
