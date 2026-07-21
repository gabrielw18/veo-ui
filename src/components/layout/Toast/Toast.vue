<script setup lang="ts">
import { computed } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'
import { useToast } from '@/composables/useToast'
import { useVeoLocale } from '@/locale'

import type { ToastProviderProps } from './Toast.types'

const props = withDefaults(defineProps<ToastProviderProps>(), {
  placement: 'top-right',
})

const { toasts, remove } = useToast()
const { t } = useVeoLocale()

const variantIcon: Record<string, string> = {
  info:    'InfoCircle',
  success: 'CheckCircle',
  warning: 'DangerTriangle',
  error:   'CloseCircle',
}

const placementClass = computed(() => `-${props.placement}`)
</script>

<template>
  <Teleport to="body">
    <div class="veo-toast-provider" :class="placementClass" aria-live="polite" aria-atomic="false">
      <TransitionGroup name="veo-toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="veo-toast"
          :class="`-${toast.variant}`"
          role="alert"
        >
          <span class="veo-toast__icon" aria-hidden="true">
            <VeoIcon :icon="variantIcon[toast.variant]" :size="18" />
          </span>
          <div class="veo-toast__content">
            <p class="veo-toast__title">{{ toast.title }}</p>
            <p v-if="toast.message" class="veo-toast__message">{{ toast.message }}</p>
          </div>
          <button
            class="veo-toast__close"
            :aria-label="t('actions.closeToast')"
            @click="remove(toast.id)"
          >
            <VeoIcon icon="CloseCircle" :size="16" aria-hidden="true" />
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style lang="scss">
.veo-toast-provider {
  position: fixed;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-2);
  padding: var(--veo-space-4);
  pointer-events: none;

  &.-top-right    { top: 0; right: 0; align-items: flex-end; }
  &.-top-left     { top: 0; left: 0; align-items: flex-start; }
  &.-top-center   { top: 0; left: 50%; transform: translateX(-50%); align-items: center; }
  &.-bottom-right { bottom: 0; right: 0; align-items: flex-end; }
  &.-bottom-left  { bottom: 0; left: 0; align-items: flex-start; }
  &.-bottom-center{ bottom: 0; left: 50%; transform: translateX(-50%); align-items: center; }
}

.veo-toast {
  display: flex;
  align-items: flex-start;
  gap: var(--veo-space-3);
  padding: var(--veo-space-3) var(--veo-space-4);
  border-radius: var(--veo-radius-md);
  border: 1px solid var(--veo-border-default);
  background-color: var(--veo-bg-surface);
  min-width: 280px;
  max-width: 420px;
  pointer-events: all;
  @include elevation('md');

  &__icon {
    display: inline-flex;
    flex-shrink: 0;
    margin-top: 1px;
  }

  &__content {
    flex: 1;
    min-width: 0;
  }

  &__title {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__message {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 4px 0 0;
  }

  &__close {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    color: var(--veo-text-muted);
    flex-shrink: 0;
    border-radius: var(--veo-radius-xs);
    transition: color var(--veo-transition-fast);

    &:hover { color: var(--veo-text-primary); }
    @include focus-visible-ring;
  }

  // — Variantes
  &.-info    &__icon { color: var(--veo-brand-default); }
  &.-success &__icon { color: var(--veo-status-success); }
  &.-warning &__icon { color: var(--veo-status-warning); }
  &.-error   &__icon { color: var(--veo-status-error); }
}

// — Transition
.veo-toast-enter-active,
.veo-toast-leave-active {
  transition: all var(--veo-transition-fast);
}

.veo-toast-enter-from,
.veo-toast-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.96);
}

.veo-toast-move {
  transition: transform var(--veo-transition-fast);
}
</style>
