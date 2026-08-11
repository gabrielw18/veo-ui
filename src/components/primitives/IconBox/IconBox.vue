<script setup lang="ts">
import { computed } from 'vue'

// @solar-icons/vue 2.x: ver comentário equivalente em Icon.vue.
import * as SolarIcons from '@solar-icons/vue/dynamic'

import type { IconBoxProps } from './IconBox.types'
import type { Component } from 'vue'

const props = withDefaults(defineProps<IconBoxProps>(), {
  variant: 'blue',
  weight:  'Linear',
  size:    'md',
})

const classList = computed(() => {
  const classes = [`-${props.size}`]
  if (props.gradient) {
    classes.push('-gradient', `-grad-${props.gradient}`)
  } else {
    classes.push(`-${props.variant}`)
  }
  return classes
})

const iconSize = computed(() => props.size === 'sm' ? 20 : 24)

const iconComponent = computed(() => props.icon ? (SolarIcons as Record<string, Component>)[`${props.icon}Icon`] : null)
</script>

<template>
  <div class="veo-icon-box" :class="classList">
    <component
      :is="iconComponent"
      v-if="iconComponent"
      :size="iconSize"
      :weight="weight"
      aria-hidden="true"
    />
    <slot v-else></slot>
  </div>
</template>

<style lang="scss">
.veo-icon-box {
  --veo-icon-box-dimension: 40px;
  --veo-icon-box-padding: 8px;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-sizing: border-box;
  border-radius: var(--veo-radius-md);
  width: var(--veo-icon-box-dimension);
  height: var(--veo-icon-box-dimension);
  padding: var(--veo-icon-box-padding);

  &.-sm {
    --veo-icon-box-dimension: 32px;
    --veo-icon-box-padding: 6px;
  }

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
