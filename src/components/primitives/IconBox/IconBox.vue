<script setup lang="ts">
import { computed } from 'vue'

import * as SolarIcons from '@solar-icons/vue'

import type { IconBoxProps } from './IconBox.types'
import type { Component } from 'vue'

const props = withDefaults(defineProps<IconBoxProps>(), {
  variant: 'blue',
  weight:  'Linear',
})

const classList = computed(() => {
  if (props.gradient) {
    return ['-gradient', `-grad-${props.gradient}`]
  }
  return [`-${props.variant}`]
})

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

  &.-gradient {
    border: 1px solid color-mix(in srgb, var(--veo-border-default) 80%, transparent);
  }

  &.-gradient.-grad-primary {
    background: var(--veo-iconbox-grad-primary);
    color: var(--veo-text-on-brand);
  }

  &.-gradient.-grad-secondary {
    background: var(--veo-iconbox-grad-secondary);
    color: var(--veo-text-on-brand);
  }

  &.-gradient.-grad-tertiary {
    background: var(--veo-iconbox-grad-tertiary);
    color: var(--veo-text-on-brand);
  }

  &.-gradient.-grad-quaternary {
    background: var(--veo-iconbox-grad-quaternary);
    color: var(--veo-text-on-brand);
  }
}
</style>
