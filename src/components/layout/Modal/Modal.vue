<script setup lang="ts">
import { onBeforeUnmount, ref, watch, nextTick } from 'vue'

import { VeoButton } from '@/components/primitives/Button'
import { useFocusTrap } from '@/composables/useFocusTrap'
import { lockDocumentScroll, unlockDocumentScroll } from '@/composables/useScrollLock'

import type { ModalEmits, ModalProps } from './Modal.types'

defineOptions({
  // Permite que `class` e demais atributos passados ao componente sejam aplicados
  // ao `.veo-modal` real (filho do <Teleport>) em vez de gerar o warning Vue
  // "Extraneous non-props attributes (class) ... renders fragment or teleport root nodes".
  inheritAttrs: false,
})

const props = withDefaults(defineProps<ModalProps>(), {
  size: 'md',
})

const emit = defineEmits<ModalEmits>()

const dialogRef = ref<HTMLElement | null>(null)
const visible   = ref(false)
const { activate, deactivate } = useFocusTrap(dialogRef)

let scrollLocked = false

function close() {
  visible.value = false
  setTimeout(() => {
    emit('update:modelValue', false)
    emit('close')
    deactivate()
  }, 200)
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
      visible.value = true
      emit('open')
      if (!scrollLocked) {
        lockDocumentScroll()
        scrollLocked = true
      }
      await nextTick()
      document.addEventListener('keydown', onKeydown)
      activate()
    } else {
      document.removeEventListener('keydown', onKeydown)
      if (scrollLocked) {
        unlockDocumentScroll()
        scrollLocked = false
      }
      close()
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  if (scrollLocked) {
    unlockDocumentScroll()
    scrollLocked = false
  }
})
</script>

<template>
  <Teleport to="body" :defer="true">
    <Transition name="veo-modal">
      <div
        v-if="modelValue"
        v-bind="$attrs"
        class="veo-modal"
        :class="[`-${size}`, scrollable && '-scrollable', !visible && '-hidden']"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? 'veo-modal-title' : undefined"
      >
        <div class="veo-modal__backdrop" @click="onBackdropClick"></div>

        <div ref="dialogRef" class="veo-modal__dialog">
          <header v-if="!hideHeader" class="veo-modal__header">
            <div class="veo-modal__header-text">
              <h2 v-if="title" id="veo-modal-title" class="veo-modal__title">{{ title }}</h2>
              <p v-if="caption" class="veo-modal__caption">{{ caption }}</p>
            </div>
            <VeoButton
              v-if="!hideClose"
              variant="ghost"
              size="sm"
              leading-icon="CloseCircle"
              aria-label="Fechar modal"
              @click="close"
            />
          </header>

          <div class="veo-modal__body">
            <slot></slot>
          </div>

          <footer v-if="$slots.footer" class="veo-modal__footer">
            <slot name="footer"></slot>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style lang="scss">
.veo-modal {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--veo-space-4);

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

  &__dialog {
    position: relative;
    z-index: 1;
    background-color: var(--veo-bg-surface);
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-lg);
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: calc(100vh - var(--veo-space-8));
    min-height: 0;
    overflow: hidden;
    @include elevation('lg');
  }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--veo-space-4);
    padding: var(--veo-space-5) var(--veo-space-5) 0;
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
    padding: var(--veo-space-5);
    overflow-y: auto;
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

  // — Tamanhos
  &.-sm  &__dialog { max-width: 400px; }
  &.-md  &__dialog { max-width: 560px; }
  &.-lg  &__dialog { max-width: 720px; }
  &.-xl  &__dialog { max-width: 960px; }
  &.-full &__dialog {
    max-width: calc(100vw - var(--veo-space-8));
    max-height: calc(100vh - var(--veo-space-8));
  }

  // — Scrollable
  &.-scrollable &__body {
    overflow-y: auto;
  }
}

// — Transition
.veo-modal-enter-active,
.veo-modal-leave-active {
  transition: opacity var(--veo-transition-fast);

  .veo-modal__dialog {
    transition: transform var(--veo-transition-fast), opacity var(--veo-transition-fast);
  }
}

.veo-modal-enter-from,
.veo-modal-leave-to {
  opacity: 0;

  .veo-modal__dialog {
    transform: translateY(-8px) scale(0.98);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .veo-modal-enter-active,
  .veo-modal-leave-active {
    transition: none;

    .veo-modal__dialog {
      transition: none;
    }
  }
}
</style>
