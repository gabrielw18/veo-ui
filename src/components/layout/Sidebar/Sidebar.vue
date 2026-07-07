<script setup lang="ts">
import { computed } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'

import type { SidebarProps, SidebarEmits } from './Sidebar.types'

const props = withDefaults(defineProps<SidebarProps>(), {
  collapsed: false,
})

const emit = defineEmits<SidebarEmits>()

const classList = computed(() => [
  props.collapsed && '-collapsed',
].filter(Boolean))

function toggleCollapse() {
  emit('update:collapsed', !props.collapsed)
}
</script>

<template>
  <aside class="veo-sidebar" :class="classList">
    <div class="veo-sidebar__logo">
      <slot name="logo"></slot>
    </div>

    <nav class="veo-sidebar__nav" role="navigation">
      <slot></slot>
    </nav>

    <div class="veo-sidebar__footer">
      <slot name="footer"></slot>
      <button
        class="veo-sidebar__toggle"
        type="button"
        :aria-label="collapsed ? 'Expandir menu' : 'Colapsar menu'"
        @click="toggleCollapse"
      >
        <VeoIcon
          :icon="collapsed ? 'AltArrowRight' : 'AltArrowLeft'"
          :size="16"
          aria-hidden="true"
        />
      </button>
    </div>
  </aside>
</template>

<style lang="scss">
.veo-sidebar {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: 240px;
  height: 100%;
  background-color: var(--veo-bg-overlay);
  border-right: 1px solid var(--veo-border-default);
  transition: width var(--veo-transition-normal);
  overflow: hidden;
  flex-shrink: 0;

  &.-collapsed {
    width: 64px;
  }

  &__logo,
  &__nav,
  &__footer {
    box-sizing: border-box;
  }

  &__logo {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    height: 3.5rem;
    border-bottom: 1px solid var(--veo-border-default);
    padding: 0 var(--veo-space-3);
    flex-shrink: 0;
    overflow: hidden;
  }

  &__nav {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
    padding: var(--veo-space-3);
    overflow-x: hidden;
    overflow-y: auto;
    @include custom-scrollbar;
  }

  &__footer {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-2);
    border-top: 1px solid var(--veo-border-default);
    padding: var(--veo-space-3);
    flex-shrink: 0;
  }

  &__toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 32px;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-sm);
    background-color: transparent;
    color: var(--veo-text-muted);
    cursor: pointer;
    transition: background-color var(--veo-transition-fast), color var(--veo-transition-fast);

    &:hover {
      background-color: var(--veo-bg-surface-2);
      color: var(--veo-text-primary);
    }

    @include focus-visible-ring;
  }

  // When collapsed: hide text labels inside menu items
  &.-collapsed .veo-menu-item__label,
  &.-collapsed .veo-menu-section__label {
    display: none;
  }

  &.-collapsed .veo-menu-item {
    justify-content: center;
    min-width: unset;
    padding: var(--veo-space-2);
  }

  &.-collapsed .veo-menu-item__right {
    display: none;
  }

  &.-collapsed .veo-menu-section {
    min-width: unset;
    padding: var(--veo-space-2) 0;
    display: flex;
    justify-content: center;
  }
}
</style>
