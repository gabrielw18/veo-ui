<script setup lang="ts">
import { computed, resolveComponent } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'
import { VeoSpinner } from '@/components/primitives/Spinner'

import type { ButtonProps } from './Button.types'

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: 'primary',
  size:    'md',
  type:    'button',
})

const tag = computed(() => {
  if (props.to)   return resolveComponent('RouterLink')
  if (props.href) return 'a'
  return 'button'
})

const attrs = computed(() => {
  if (props.href) return { href: props.href, target: props.target }
  if (props.to)   return { to: props.to }
  return { type: props.type }
})

const iconOnly = computed(() =>
  (props.leadingIcon || props.trailingIcon) && !props.label && !hasDefaultSlot.value,
)

// slot detection via defineSlots
const slots = defineSlots<{ default?: () => unknown }>()
const hasDefaultSlot = computed(() => !!slots.default)

const iconSize = computed(() => {
  if (props.size === 'sm') return 14
  if (props.size === 'lg') return 24
  return 20
})

const spinnerSize = computed(() => {
  if (props.size === 'lg') return 'md'
  return 'sm'
})

const classList = computed(() => [
  `-${props.variant}`,
  `-${props.size}`,
  props.block    && '-block',
  props.loading  && '-loading',
  props.disabled && '-disabled',
  iconOnly.value && '-icon-only',
].filter(Boolean))
</script>

<template>
  <component
    :is="tag"
    class="veo-button"
    :class="classList"
    v-bind="attrs"
    :disabled="disabled || loading || undefined"
    :aria-busy="loading || undefined"
    :aria-disabled="disabled || undefined"
  >
    <VeoIcon
      v-if="leadingIcon && !loading"
      :icon="leadingIcon"
      :size="iconSize"
      weight="Linear"
      aria-hidden="true"
    />

    <VeoSpinner
      v-if="loading"
      :size="spinnerSize"
      :variant="
        variant === 'primary' || variant === 'danger' || variant === 'secondary'
          ? 'white'
          : 'default'
      "
    />

    <span v-if="!iconOnly" class="veo-button__label">
      <slot>{{ label }}</slot>
    </span>

    <VeoIcon
      v-if="trailingIcon && !loading"
      :icon="trailingIcon"
      :size="iconSize"
      weight="Linear"
      aria-hidden="true"
    />
  </component>
</template>

<style lang="scss">
.veo-button {
  // Sem isto o botão herda `content-box` e soma padding + borda por cima da
  // largura: um `<a>` (variante `href`) com `-block` (width:100%) estoura o
  // container em ~42px, porque anchors não recebem o `border-box` que o UA
  // dá aos <button>. O componente fixa o próprio box model em vez de depender
  // de um reset global do consumidor.
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--veo-space-1);
  border: 1px solid transparent;
  border-radius: var(--veo-radius-sm);
  font-family: var(--veo-font-body);
  font-weight: var(--veo-font-weight-medium);
  white-space: nowrap;
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color var(--veo-transition-fast),
    border-color     var(--veo-transition-fast),
    color            var(--veo-transition-fast),
    opacity          var(--veo-transition-fast);

  @include focus-visible-ring;

  .veo-icon[class] {
    color: currentColor;
  }

  &__label {
    display: inline-flex;
    align-items: center;
    gap: var(--veo-space-1);
  }

  &.-sm {
    padding: var(--veo-space-1) var(--veo-space-3);
    font-size: var(--veo-font-size-xs);
    line-height: var(--veo-line-height-xs);
    gap: var(--veo-space-1);
  }

  &.-md {
    padding: var(--veo-space-2) var(--veo-space-5);
    font-size: var(--veo-font-size-sm);
    line-height: var(--veo-line-height-sm);
  }

  &.-lg {
    padding: var(--veo-space-3) var(--veo-space-6);
    font-size: var(--veo-font-size-md);
    line-height: var(--veo-line-height-md);
    gap: var(--veo-space-2);
  }

  &.-icon-only {
    &.-sm { padding: var(--veo-space-1); }
    &.-md { padding: var(--veo-space-2); }
    &.-lg { padding: var(--veo-space-3); }
  }

  &.-block {
    width: 100%;
  }

  &.-primary {
    background-color: var(--veo-brand-default);
    border-color:     var(--veo-brand-default);
    color:            var(--veo-text-on-brand);

    &:hover:not(.-disabled) {
      background-color: var(--veo-brand-hover);
      border-color:     var(--veo-brand-hover);
    }

    &.-disabled {
      background-color: var(--veo-text-disabled);
      border-color:     var(--veo-text-disabled);
      color:            var(--veo-text-on-brand);
      opacity:          1;
    }
  }

  &.-secondary {
    background-color: var(--veo-accent-default);
    border-color:     var(--veo-accent-default);
    color:            var(--veo-text-on-brand);

    &:hover:not(.-disabled) {
      background-color: color-mix(in srgb, var(--veo-accent-default) 82%, black);
      border-color:     color-mix(in srgb, var(--veo-accent-default) 82%, black);
    }

    &.-disabled {
      background-color: var(--veo-accent-subtle);
      border-color:     var(--veo-border-default);
      color:            var(--veo-text-disabled);
      opacity:          1;
    }
  }

  &.-ghost {
    background-color: transparent;
    border-color:     transparent;
    color:            var(--veo-text-secondary);

    &:hover:not(.-disabled) {
      background-color: var(--veo-bg-surface-2);
      color:            var(--veo-text-primary);
    }

    &.-disabled {
      color:   var(--veo-text-disabled);
      opacity: 1;
    }
  }

  &.-danger {
    background-color: var(--veo-status-error);
    border-color:     var(--veo-status-error);
    color:            var(--veo-text-on-brand);

    &:hover:not(.-disabled) {
      background-color: color-mix(in srgb, var(--veo-status-error) 88%, black);
      border-color:     color-mix(in srgb, var(--veo-status-error) 88%, black);
    }

    &.-disabled {
      background-color: var(--veo-text-disabled);
      border-color:     var(--veo-text-disabled);
      color:            var(--veo-text-on-brand);
      opacity:          1;
    }
  }

  &.-link {
    background-color: transparent;
    border-color:     transparent;
    color:            var(--veo-brand-default);
    padding-left:     0;
    padding-right:    0;

    &:hover:not(.-disabled) {
      color: var(--veo-brand-hover);
    }

    &.-disabled {
      color:   var(--veo-text-disabled);
      opacity: 1;
    }
  }

  &.-loading {
    pointer-events: none;
    opacity: 0.85;
  }

  &.-disabled {
    pointer-events: none;
  }
}
</style>
