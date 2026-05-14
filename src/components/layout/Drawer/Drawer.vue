<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

import { VeoButton } from '@/components/primitives/Button'
import { useFocusTrap } from '@/composables/useFocusTrap'

import type { DrawerEmits, DrawerProps } from './Drawer.types'

const props = withDefaults(defineProps<DrawerProps>(), {
  placement: 'right',
  size:      'md',
})

const emit = defineEmits<DrawerEmits>()

const panelRef = ref<HTMLElement | null>(null)
const { activate, deactivate } = useFocusTrap(panelRef)

function close() {
  emit('update:modelValue', false)
  emit('close')
  deactivate()
  document.body.style.overflow = ''
}

function onBackdropClick() {
  if (!props.noCloseOnBackdrop) close()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && !props.noCloseOnEsc) close()
}

watch(
  () => props.modelValue,
  async (val) => {
    if (val) {
      emit('open')
      await nextTick()
      document.addEventListener('keydown', onKeydown)
      document.body.style.overflow = 'hidden'
      activate()
    } else {
      document.removeEventListener('keydown', onKeydown)
      document.body.style.overflow = ''
    }
  },
  { immediate: true },
)
</script>

<template>
  <Teleport to="body">
    <Transition :name="`veo-drawer-${placement}`">
      <div
        v-if="modelValue"
        class="veo-drawer"
        :class="[`-${placement}`, `-${size}`]"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? 'veo-drawer-title' : undefined"
      >
        <div class="veo-drawer__backdrop" @click="onBackdropClick"></div>

        <div ref="panelRef" class="veo-drawer__panel">
          <header v-if="!hideHeader" class="veo-drawer__header">
            <div class="veo-drawer__header-text">
              <h2 v-if="title" id="veo-drawer-title" class="veo-drawer__title">{{ title }}</h2>
              <p v-if="caption" class="veo-drawer__caption">{{ caption }}</p>
            </div>
            <VeoButton
              v-if="!hideClose"
              variant="ghost"
              size="sm"
              leading-icon="CloseCircle"
              aria-label="Fechar drawer"
              @click="close"
            />
          </header>

          <div class="veo-drawer__body">
            <slot></slot>
          </div>

          <footer v-if="$slots.footer" class="veo-drawer__footer">
            <slot name="footer"></slot>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss">
.veo-drawer {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;

  &.-right  { justify-content: flex-end; }
  &.-left   { justify-content: flex-start; }
  &.-bottom { align-items: flex-end; }
  &.-top    { align-items: flex-start; }

  &__backdrop {
    position: absolute;
    inset: 0;
    background-color: rgba(13, 26, 54, 0.5);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
  }

  @include reduced-motion {
    &__backdrop {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
    }
  }

  &__panel {
    position: relative;
    z-index: 1;
    background-color: var(--veo-bg-surface);
    border: 1px solid var(--veo-border-default);
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-height: 0;
    @include elevation('xl');

    .veo-drawer.-right  > &,
    .veo-drawer.-left   > & {
      height: 100%;
      border-radius: 0;
      border-top: none;
      border-bottom: none;
    }

    .veo-drawer.-bottom > &,
    .veo-drawer.-top    > & {
      width: 100%;
      border-radius: 0;
      border-left: none;
      border-right: none;
    }
  }

  // — Tamanhos (right/left)
  &.-right.-sm  &__panel,
  &.-left.-sm   &__panel  { width: 320px; }

  &.-right.-md  &__panel,
  &.-left.-md   &__panel  { width: 480px; }

  &.-right.-lg  &__panel,
  &.-left.-lg   &__panel  { width: 640px; }

  &.-right.-full &__panel,
  &.-left.-full  &__panel { width: 100%; }

  // — Tamanhos (top/bottom)
  &.-bottom.-sm  &__panel,
  &.-top.-sm     &__panel  { height: 280px; }

  &.-bottom.-md  &__panel,
  &.-top.-md     &__panel  { height: 420px; }

  &.-bottom.-lg  &__panel,
  &.-top.-lg     &__panel  { height: 60vh; }

  &.-bottom.-full &__panel,
  &.-top.-full    &__panel { height: 100%; }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--veo-space-4);
    padding: var(--veo-space-5);
    border-bottom: 1px solid var(--veo-border-default);
    flex-shrink: 0;
  }

  &__header-text {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
    flex: 1;
  }

  &__title {
    @include text-heading-h6;
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__caption {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &__body {
    flex: 1;
    min-height: 0;
    min-width: 0;
    overflow-y: auto;
    padding: var(--veo-space-5);
  }

  &__footer {
    padding: var(--veo-space-4) var(--veo-space-5);
    border-top: 1px solid var(--veo-border-default);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--veo-space-3);
    flex-shrink: 0;
  }
}

// — Transitions
.veo-drawer-right-enter-active,
.veo-drawer-right-leave-active,
.veo-drawer-left-enter-active,
.veo-drawer-left-leave-active,
.veo-drawer-bottom-enter-active,
.veo-drawer-bottom-leave-active,
.veo-drawer-top-enter-active,
.veo-drawer-top-leave-active {
  transition: opacity var(--veo-transition-normal);

  .veo-drawer__panel {
    transition: transform var(--veo-transition-normal);
  }
}

.veo-drawer-right-enter-from,
.veo-drawer-right-leave-to {
  opacity: 0;
  .veo-drawer__panel { transform: translateX(100%); }
}

.veo-drawer-left-enter-from,
.veo-drawer-left-leave-to {
  opacity: 0;
  .veo-drawer__panel { transform: translateX(-100%); }
}

.veo-drawer-bottom-enter-from,
.veo-drawer-bottom-leave-to {
  opacity: 0;
  .veo-drawer__panel { transform: translateY(100%); }
}

.veo-drawer-top-enter-from,
.veo-drawer-top-leave-to {
  opacity: 0;
  .veo-drawer__panel { transform: translateY(-100%); }
}

@media (prefers-reduced-motion: reduce) {
  .veo-drawer-right-enter-active,
  .veo-drawer-right-leave-active,
  .veo-drawer-left-enter-active,
  .veo-drawer-left-leave-active,
  .veo-drawer-bottom-enter-active,
  .veo-drawer-bottom-leave-active,
  .veo-drawer-top-enter-active,
  .veo-drawer-top-leave-active {
    transition: none;

    .veo-drawer__panel {
      transition: none;
    }
  }
}
</style>
