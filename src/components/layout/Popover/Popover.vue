<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'

import type { PopoverPlacement, PopoverProps } from './Popover.types'

const props = withDefaults(defineProps<PopoverProps>(), {
  placement:           'bottom',
  offset:              8,
  closeOnClickOutside: true,
  disabled:            false,
  teleport:            true,
})

const trigger = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const isOpen = ref(false)
const coords = ref({ top: 0, left: 0 })
const resolvedPlacement = ref<PopoverPlacement>(props.placement)

const offsetPx = computed(() => `${props.offset}px`)
const usesTeleport = computed(() => props.teleport)

const placementClass = computed(() =>
  usesTeleport.value
    ? [`-${resolvedPlacement.value}`, '-floating']
    : [`-${props.placement}`],
)

const panelStyle = computed(() => {
  if (!usesTeleport.value) {
    return { '--veo-popover-offset': offsetPx.value }
  }
  return {
    top:  `${String(coords.value.top)}px`,
    left: `${String(coords.value.left)}px`,
  }
})

function flipVertical(placement: PopoverPlacement): PopoverPlacement {
  switch (placement) {
    case 'bottom':       return 'top'
    case 'bottom-start': return 'top-start'
    case 'bottom-end':   return 'top-end'
    case 'top':          return 'bottom'
    case 'top-start':    return 'bottom-start'
    case 'top-end':      return 'bottom-end'
    default:             return placement
  }
}

function updateFloatingPosition(): void {
  const triggerEl = trigger.value
  const panelEl = panel.value
  if (!triggerEl || !panelEl) return

  const rect = triggerEl.getBoundingClientRect()
  const panelRect = panelEl.getBoundingClientRect()
  const gap = props.offset
  let placement = props.placement

  const spaceBelow = window.innerHeight - rect.bottom
  const spaceAbove = rect.top
  const needed = panelRect.height + gap

  if (placement.startsWith('bottom') && spaceBelow < needed && spaceAbove > spaceBelow) {
    placement = flipVertical(placement)
  }
  else if (placement.startsWith('top') && spaceAbove < needed && spaceBelow > spaceAbove) {
    placement = flipVertical(placement)
  }

  resolvedPlacement.value = placement

  switch (placement) {
    case 'top':
      coords.value = {
        top:  rect.top - gap,
        left: rect.left + rect.width / 2,
      }
      break
    case 'top-start':
      coords.value = {
        top:  rect.top - gap,
        left: rect.left,
      }
      break
    case 'top-end':
      coords.value = {
        top:  rect.top - gap,
        left: rect.right,
      }
      break
    case 'bottom':
      coords.value = {
        top:  rect.bottom + gap,
        left: rect.left + rect.width / 2,
      }
      break
    case 'bottom-start':
      coords.value = {
        top:  rect.bottom + gap,
        left: rect.left,
      }
      break
    case 'bottom-end':
      coords.value = {
        top:  rect.bottom + gap,
        left: rect.right,
      }
      break
    case 'left':
      coords.value = {
        top:  rect.top + rect.height / 2,
        left: rect.left - gap,
      }
      break
    case 'right':
    default:
      coords.value = {
        top:  rect.top + rect.height / 2,
        left: rect.right + gap,
      }
      break
  }
}

async function open(): Promise<void> {
  isOpen.value = true
  if (!usesTeleport.value) return
  await nextTick()
  updateFloatingPosition()
  // Segundo frame: altura real do painel após estilos/transição inicial.
  requestAnimationFrame(() => updateFloatingPosition())
}

function close(): void {
  isOpen.value = false
}

function toggle(): void {
  if (props.disabled) return
  if (isOpen.value) close()
  else void open()
}

function onKeydown(e: KeyboardEvent): void {
  if (e.key === 'Escape' && isOpen.value) close()
}

function onPointerDown(e: MouseEvent): void {
  if (!props.closeOnClickOutside || !isOpen.value) return
  const target = e.target as Node
  if (trigger.value?.contains(target)) return
  if (panel.value?.contains(target)) return
  close()
}

function onScrollOrResize(): void {
  if (!isOpen.value || !usesTeleport.value) return
  updateFloatingPosition()
}

watch(() => props.placement, () => {
  if (isOpen.value && usesTeleport.value) updateFloatingPosition()
})

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('mousedown', onPointerDown)
  window.addEventListener('scroll', onScrollOrResize, true)
  window.addEventListener('resize', onScrollOrResize)
})

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('mousedown', onPointerDown)
  window.removeEventListener('scroll', onScrollOrResize, true)
  window.removeEventListener('resize', onScrollOrResize)
})
</script>

<template>
  <div class="veo-popover">
    <div ref="trigger" class="veo-popover__trigger" @click="toggle">
      <slot></slot>
    </div>
    <Teleport to="body" :disabled="!usesTeleport">
      <Transition :name="usesTeleport ? 'veo-popover-floating' : 'veo-popover'">
        <div
          v-if="isOpen"
          ref="panel"
          class="veo-popover__panel"
          :class="placementClass"
          :style="panelStyle"
          role="dialog"
          aria-modal="false"
        >
          <slot name="content"></slot>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style lang="scss">
.veo-popover {
  position: relative;
  display: inline-block;

  &__trigger {
    display: inline-flex;
    cursor: pointer;
  }

  &__panel {
    position: absolute;
    z-index: var(--veo-z-popover, 1100);
    background-color: var(--veo-bg-surface);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-md);
    padding: var(--veo-space-3);
    @include elevation('md');
    min-width: 200px;

    &.-bottom {
      top: calc(100% + var(--veo-popover-offset, 8px));
      left: 50%;
      transform: translateX(-50%);
    }

    &.-bottom-start {
      top: calc(100% + var(--veo-popover-offset, 8px));
      left: 0;
      transform: none;
    }

    &.-bottom-end {
      top: calc(100% + var(--veo-popover-offset, 8px));
      right: 0;
      left: auto;
      transform: none;
    }

    &.-top {
      bottom: calc(100% + var(--veo-popover-offset, 8px));
      left: 50%;
      transform: translateX(-50%);
    }

    &.-top-start {
      bottom: calc(100% + var(--veo-popover-offset, 8px));
      left: 0;
      transform: none;
    }

    &.-top-end {
      bottom: calc(100% + var(--veo-popover-offset, 8px));
      right: 0;
      left: auto;
      transform: none;
    }

    &.-left {
      right: calc(100% + var(--veo-popover-offset, 8px));
      top: 50%;
      transform: translateY(-50%);
    }

    &.-right {
      left: calc(100% + var(--veo-popover-offset, 8px));
      top: 50%;
      transform: translateY(-50%);
    }

    // Teleport + fixed: top/left vêm do script; transform só alinha.
    &.-floating {
      position: fixed;
      right: auto;
      bottom: auto;

      &.-bottom {
        transform: translateX(-50%);
      }

      &.-bottom-start {
        transform: none;
      }

      &.-bottom-end {
        transform: translateX(-100%);
      }

      &.-top {
        transform: translate(-50%, -100%);
      }

      &.-top-start {
        transform: translateY(-100%);
      }

      &.-top-end {
        transform: translate(-100%, -100%);
      }

      &.-left {
        transform: translate(-100%, -50%);
      }

      &.-right {
        transform: translateY(-50%);
      }
    }
  }
}

// — Transition (inline / absolute)
.veo-popover-enter-active,
.veo-popover-leave-active {
  transition: opacity var(--veo-transition-fast), transform var(--veo-transition-fast);
}

.veo-popover-enter-from,
.veo-popover-leave-to {
  opacity: 0;
}

.veo-popover__panel.-bottom.veo-popover-enter-from,
.veo-popover__panel.-bottom.veo-popover-leave-to {
  transform: translateX(-50%) scale(0.95);
}

.veo-popover__panel.-bottom-start.veo-popover-enter-from,
.veo-popover__panel.-bottom-start.veo-popover-leave-to,
.veo-popover__panel.-bottom-end.veo-popover-enter-from,
.veo-popover__panel.-bottom-end.veo-popover-leave-to,
.veo-popover__panel.-top-start.veo-popover-enter-from,
.veo-popover__panel.-top-start.veo-popover-leave-to,
.veo-popover__panel.-top-end.veo-popover-enter-from,
.veo-popover__panel.-top-end.veo-popover-leave-to {
  transform: scale(0.95);
}

.veo-popover__panel.-top.veo-popover-enter-from,
.veo-popover__panel.-top.veo-popover-leave-to {
  transform: translateX(-50%) scale(0.95);
}

.veo-popover__panel.-left.veo-popover-enter-from,
.veo-popover__panel.-left.veo-popover-leave-to {
  transform: translateY(-50%) scale(0.95);
}

.veo-popover__panel.-right.veo-popover-enter-from,
.veo-popover__panel.-right.veo-popover-leave-to {
  transform: translateY(-50%) scale(0.95);
}

// — Transition (teleport / fixed) — só opacity para não brigar com transforms de alinhamento
.veo-popover-floating-enter-active,
.veo-popover-floating-leave-active {
  transition: opacity var(--veo-transition-fast);
}

.veo-popover-floating-enter-from,
.veo-popover-floating-leave-to {
  opacity: 0;
}
</style>
