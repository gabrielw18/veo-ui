<script setup lang="ts">
import type { PageHeaderProps } from './PageHeader.types'

defineProps<PageHeaderProps>()
</script>

<template>
  <header class="veo-page-header">
    <div class="veo-page-header__content">
      <p
        v-if="eyebrow"
        class="veo-page-header__eyebrow"
      >
        {{ eyebrow }}
      </p>
      <h1 class="veo-page-header__title">
        <slot name="title">{{ title }}</slot>
      </h1>
      <p
        v-if="caption || $slots.caption"
        class="veo-page-header__caption"
      >
        <slot name="caption">{{ caption }}</slot>
      </p>
      <div
        v-if="$slots.meta"
        class="veo-page-header__meta"
      >
        <slot name="meta"></slot>
      </div>
    </div>
    <div
      v-if="$slots.actions"
      class="veo-page-header__actions"
    >
      <slot name="actions"></slot>
    </div>
  </header>
</template>

<style lang="scss">
/*
 * Sem margin-bottom de propósito: o PageHeader é sempre filho de um container
 * com `gap` (VeoPage, VeoStack), e margem SOMA ao gap em vez de colapsar nele
 * — era isso que dava 48px abaixo do título e 24px entre as demais seções.
 * Espaçamento é responsabilidade do container.
 */
.veo-page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--veo-space-4);

  &__content {
    min-width: 0;
    flex: 1;
  }

  &__eyebrow {
    margin: 0 0 var(--veo-space-2);
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xxxs);
    font-weight: var(--veo-font-weight-regular);
    letter-spacing: var(--veo-letter-spacing-xl);
    text-transform: uppercase;
    color: var(--veo-text-muted);
  }

  &__title {
    margin: 0 0 var(--veo-space-1);
    font-family: var(--veo-font-display);
    font-size: var(--veo-font-size-xl);
    font-weight: var(--veo-font-weight-extrabold);
    letter-spacing: var(--veo-letter-spacing-sm);
    line-height: var(--veo-line-height-sm);
    color: var(--veo-text-primary);
  }

  &__caption {
    margin: 0;
    font-size: var(--veo-font-size-sm);
    font-weight: var(--veo-font-weight-light);
    color: var(--veo-text-muted);
    line-height: var(--veo-line-height-md);
  }

  &__meta {
    margin-top: var(--veo-space-3);
  }

  &__actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--veo-space-2-5);
    flex-shrink: 0;
  }
}
</style>
