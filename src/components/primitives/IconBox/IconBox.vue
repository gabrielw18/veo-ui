<script setup lang="ts">
import { computed } from 'vue'

import * as SolarIcons from '@solar-icons/vue'

import type { IconBoxProps } from './IconBox.types'
import type { Component } from 'vue'

const props = withDefaults(defineProps<IconBoxProps>(), {
  variant: 'blue',
  weight:  'Linear',
})

const classList     = computed(() => [`-${props.variant}`])
const iconComponent = computed(() => props.icon ? (SolarIcons as Record<string, Component>)[props.icon] : null)
</script>

<template>
  <div class="veo-icon-box" :class="classList">
    <component
      :is="iconComponent"
      v-if="iconComponent"
      :size="18"
      :weight="weight"
      aria-hidden="true"
    />
    <slot v-else></slot>
  </div>
</template>

<style lang="scss">
.veo-icon-box {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: var(--veo-radius-md);
  width: 38px;
  height: 38px;
  padding: 10px;

  &.-blue   { background-color: var(--veo-transparent-blue);   color: var(--veo-brand-default); }
  &.-green  { background-color: var(--veo-transparent-green);  color: var(--veo-status-success); }
  &.-amber  { background-color: var(--veo-transparent-amber);  color: var(--veo-status-warning); }
  &.-red    { background-color: var(--veo-transparent-red);    color: var(--veo-status-error); }
  &.-purple { background-color: var(--veo-transparent-purple); color: var(--veo-color-purple-600); }
  &.-ghost  { color: var(--veo-text-secondary); }
}
</style>
