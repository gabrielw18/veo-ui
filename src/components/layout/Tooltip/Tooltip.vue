<script setup lang="ts">
import { ref, computed } from 'vue'

import type { TooltipProps } from './Tooltip.types'

const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'top',
})

const visible = ref(false)

function show() { if (!props.disabled) visible.value = true }
function hide() { visible.value = false }

const classList = computed(() => [
  'veo-tooltip__bubble',
  `-${props.placement}`,
])
</script>

<template>
  <span
    class="veo-tooltip"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <slot></slot>
    <Transition name="veo-tooltip">
      <span
        v-if="visible"
        :class="classList"
        role="tooltip"
      >
        {{ content }}
      </span>
    </Transition>
  </span>
</template>

<style lang="scss">
.veo-tooltip {
  position: relative;
  display: inline-flex;
  align-items: center;

  &__bubble {
    position: absolute;
    z-index: 2000;
    @include text-caption;
    background-color: var(--veo-text-primary);
    color: var(--veo-color-white);
    padding: 5px 8px;
    border-radius: var(--veo-radius-xs);
    white-space: nowrap;
    pointer-events: none;
    @include elevation('sm');

    // — Posicionamento
    &.-top {
      bottom: calc(100% + 6px);
      left: 50%;
      transform: translateX(-50%);
    }

    &.-bottom {
      top: calc(100% + 6px);
      left: 50%;
      transform: translateX(-50%);
    }

    &.-left {
      right: calc(100% + 6px);
      top: 50%;
      transform: translateY(-50%);
    }

    &.-right {
      left: calc(100% + 6px);
      top: 50%;
      transform: translateY(-50%);
    }
  }
}

// — Transition
.veo-tooltip-enter-active,
.veo-tooltip-leave-active {
  transition: opacity var(--veo-transition-fast), transform var(--veo-transition-fast);
}

.veo-tooltip-enter-from,
.veo-tooltip-leave-to {
  opacity: 0;
  transform: translateX(-50%) scale(0.95);
}

.veo-tooltip__bubble.-left.veo-tooltip-enter-from,
.veo-tooltip__bubble.-left.veo-tooltip-leave-to,
.veo-tooltip__bubble.-right.veo-tooltip-enter-from,
.veo-tooltip__bubble.-right.veo-tooltip-leave-to {
  transform: translateY(-50%) scale(0.95);
}
</style>
