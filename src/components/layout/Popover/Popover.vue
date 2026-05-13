<script setup lang="ts">
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'

import { useClickOutside } from '@/composables/useClickOutside'

import type { PopoverProps } from './Popover.types'

const props = withDefaults(defineProps<PopoverProps>(), {
  placement:           'bottom',
  offset:              8,
  closeOnClickOutside: true,
  disabled:            false,
})

const root    = ref<HTMLElement | null>(null)
const isOpen  = ref(false)

function toggle() {
  if (props.disabled) return
  isOpen.value = !isOpen.value
}

function close() {
  isOpen.value = false
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) close()
}

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))

useClickOutside(root, () => {
  if (props.closeOnClickOutside) close()
})

const offsetPx = computed(() => `${props.offset}px`)

const placementClass = computed(() => `-${props.placement}`)
</script>

<template>
  <div ref="root" class="veo-popover">
    <div class="veo-popover__trigger" @click="toggle">
      <slot></slot>
    </div>
    <Transition name="veo-popover">
      <div
        v-if="isOpen"
        class="veo-popover__panel"
        :class="placementClass"
        :style="{ '--veo-popover-offset': offsetPx }"
        role="dialog"
        aria-modal="false"
      >
        <slot name="content"></slot>
      </div>
    </Transition>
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
    z-index: 50;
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
  }
}

// — Transition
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
.veo-popover__panel.-bottom-end.veo-popover-leave-to {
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
</style>
