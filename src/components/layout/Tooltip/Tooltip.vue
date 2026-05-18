<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

import type { TooltipProps } from './Tooltip.types'

const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'top',
  strategy: 'inline',
  tone: 'default',
})

const GAP_PX = 8

const anchor = ref<HTMLElement | null>(null)
const visible = ref(false)
const coords = ref({ top: 0, left: 0 })

const isFloating = computed(() => props.strategy === 'floating')

const bubbleClassList = computed(() => [
  'veo-tooltip__bubble',
  `-${props.placement}`,
  props.tone === 'subtle' && '-subtle',
  isFloating.value && '-floating',
].filter(Boolean))

const bubbleStyle = computed(() => {
  if (!isFloating.value) {
    return undefined
  }
  return {
    top: `${String(coords.value.top)}px`,
    left: `${String(coords.value.left)}px`,
  }
})

function updateFloatingPosition (): void {
  const el = anchor.value
  if (!el) {
    return
  }
  const rect = el.getBoundingClientRect()
  switch (props.placement) {
    case 'top':
      coords.value = {
        top: rect.top - GAP_PX,
        left: rect.left + rect.width / 2,
      }
      break
    case 'bottom':
      coords.value = {
        top: rect.bottom + GAP_PX,
        left: rect.left + rect.width / 2,
      }
      break
    case 'left':
      coords.value = {
        top: rect.top + rect.height / 2,
        left: rect.left - GAP_PX,
      }
      break
    case 'right':
    default:
      coords.value = {
        top: rect.top + rect.height / 2,
        left: rect.right + GAP_PX,
      }
      break
  }
}

async function show (): Promise<void> {
  if (props.disabled || !props.content.trim()) {
    return
  }
  visible.value = true
  if (isFloating.value) {
    await nextTick()
    updateFloatingPosition()
  }
}

function hide (): void {
  visible.value = false
}

function onScrollOrResize (): void {
  if (!isFloating.value || !visible.value) {
    return
  }
  hide()
}

onMounted(() => {
  window.addEventListener('scroll', onScrollOrResize, true)
  window.addEventListener('resize', onScrollOrResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScrollOrResize, true)
  window.removeEventListener('resize', onScrollOrResize)
})
</script>

<template>
  <span
    ref="anchor"
    class="veo-tooltip"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
  >
    <slot></slot>
    <Teleport v-if="isFloating" to="body" :disabled="!isFloating">
      <Transition name="veo-tooltip-floating">
        <span
          v-if="visible"
          :class="bubbleClassList"
          :style="bubbleStyle"
          role="tooltip"
        >
          {{ content }}
        </span>
      </Transition>
    </Teleport>
    <Transition v-else name="veo-tooltip">
      <span
        v-if="visible"
        :class="bubbleClassList"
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
  min-width: 0;

  &__bubble {
    position: absolute;
    z-index: var(--veo-z-tooltip, 12000);
    @include text-caption;
    background-color: var(--veo-text-primary);
    color: var(--veo-color-white);
    padding: 5px 8px;
    border-radius: var(--veo-radius-xs);
    white-space: nowrap;
    pointer-events: none;
    @include elevation('sm');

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

    &.-subtle {
      max-width: 14rem;
      padding: var(--veo-space-1) var(--veo-space-2);
      font-size: var(--veo-font-size-xs);
      line-height: var(--veo-line-height-sm);
      font-weight: var(--veo-font-weight-medium);
      color: var(--veo-text-secondary);
      background: color-mix(in srgb, var(--veo-bg-overlay) 92%, #000 8%);
      border: 1px solid var(--veo-border-default);
      border-radius: var(--veo-radius-sm);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.42);
      backdrop-filter: blur(6px);
    }

    &.-floating {
      position: fixed;

      &.-top {
        bottom: auto;
        transform: translate(-50%, -100%);
      }

      &.-bottom {
        top: auto;
        transform: translate(-50%, 0);
      }

      &.-left {
        right: auto;
        transform: translate(-100%, -50%);
      }

      &.-right {
        left: auto;
        transform: translate(0, -50%);
      }
    }
  }
}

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

.veo-tooltip-floating-enter-active,
.veo-tooltip-floating-leave-active {
  transition: opacity var(--veo-transition-fast);
}

.veo-tooltip-floating-enter-from,
.veo-tooltip-floating-leave-to {
  opacity: 0;
}
</style>
