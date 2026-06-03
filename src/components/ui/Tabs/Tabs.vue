<script setup lang="ts">
import { computed } from 'vue'

import { VeoBadge } from '@/components/primitives/Badge'
import { Size } from '@/constants'

import type { TabsEmits, TabsProps } from './Tabs.types'

const props = withDefaults(defineProps<TabsProps>(), {
  variant: 'underline',
  size:    Size.Md,
})

const emit = defineEmits<TabsEmits>()

const classList = computed(() => [
  `-${props.variant}`,
  `-${props.size}`,
])

function selectTab(id: string, disabled?: boolean) {
  if (disabled) return
  emit('update:modelValue', id)
}
</script>

<template>
  <div
    class="veo-tabs"
    :class="classList"
    role="tablist"
  >
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      class="veo-tabs__tab"
      :class="{
        '-active': modelValue === tab.id,
        '-disabled': tab.disabled,
      }"
      :aria-selected="modelValue === tab.id"
      :disabled="tab.disabled"
      @click="selectTab(tab.id, tab.disabled)"
    >
      <span class="veo-tabs__label">{{ tab.label }}</span>
      <VeoBadge
        v-if="tab.badge"
        :label="tab.badge"
        variant="blue"
        size="sm"
        :show-bullet="false"
      />
    </button>
  </div>
</template>

<style lang="scss">
.veo-tabs {
  display: inline-flex;
  align-items: center;
  gap: var(--veo-space-1);
  max-width: 100%;

  &.-underline {
    border-bottom: 1px solid var(--veo-border-default);
    gap: var(--veo-space-4);
    width: 100%;

    .veo-tabs__tab {
      border-radius: 0;
      border-bottom: 2px solid transparent;
      margin-bottom: -1px;
      padding: var(--veo-space-2) var(--veo-space-1);

      &.-active {
        border-bottom-color: var(--veo-brand-default);
        color: var(--veo-brand-default);
      }
    }
  }

  &.-pills {
    flex-wrap: wrap;
    gap: var(--veo-space-2);

    .veo-tabs__tab {
      border-radius: var(--veo-radius-full);
      border: 1px solid var(--veo-border-default);
      background: var(--veo-bg-surface);

      &.-active {
        background: var(--veo-brand-subtle);
        border-color: color-mix(in srgb, var(--veo-brand-default) 30%, transparent);
        color: var(--veo-brand-default);
      }
    }
  }

  &.-segmented {
    padding: var(--veo-space-0-5);
    border-radius: var(--veo-radius-md);
    background: var(--veo-bg-surface-2);
    border: 1px solid var(--veo-border-default);

    .veo-tabs__tab {
      border-radius: var(--veo-radius-sm);

      &.-active {
        background: var(--veo-bg-surface);
        box-shadow: var(--veo-shadow-sm);
        color: var(--veo-text-primary);
      }
    }
  }

  &.-sm .veo-tabs__tab {
    padding: var(--veo-space-1-5) var(--veo-space-3);
    font-size: var(--veo-font-size-xs);
  }

  &.-md .veo-tabs__tab {
    padding: var(--veo-space-2) var(--veo-space-4);
    font-size: var(--veo-font-size-sm);
  }

  &__tab {
    display: inline-flex;
    align-items: center;
    gap: var(--veo-space-2);
    border: none;
    background: transparent;
    color: var(--veo-text-muted);
    font-weight: var(--veo-font-weight-medium);
    cursor: pointer;
    transition:
      background-color var(--veo-transition-fast),
      color var(--veo-transition-fast),
      border-color var(--veo-transition-fast);

    &:hover:not(.-disabled):not(.-active) {
      color: var(--veo-text-secondary);
    }

    &.-disabled {
      opacity: 0.4;
      cursor: default;
    }

    @include focus-visible-ring;
  }

  &__label {
    white-space: nowrap;
  }
}
</style>
