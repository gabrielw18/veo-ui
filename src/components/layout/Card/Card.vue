<script setup lang="ts">
import { computed } from 'vue'

import { VeoSpinner } from '@/components/primitives/Spinner'

import type { CardProps } from './Card.types'

const props = withDefaults(defineProps<CardProps>(), {
  variant: 'default',
})

const slots = defineSlots<{
  default?:        () => unknown
  'header-actions'?: () => unknown
  footer?:         () => unknown
}>()

const hasHeaderActions = computed(() => !!slots['header-actions'])
const hasFooter        = computed(() => !!slots.footer)
const hasHeader        = computed(() => !!(props.title || props.caption || hasHeaderActions.value))

const classList = computed(() => [
  'veo-card',
  props.loading       && '-loading',
  props.noPadding     && '-no-padding',
  props.transparent   && '-transparent',
  props.flat          && '-flat',
  props.accent        && `-accent-${props.accent}`,
  props.variant       && props.variant !== 'default' && `-variant-${props.variant}`,
  props.glowOnHover   && '-glow-on-hover',
  props.clickable     && '-clickable',
].filter(Boolean))

/*
 * O `@click` vem de quem usa o card (fallthrough de atributo na raiz), não de
 * um emit próprio. Para o teclado ativar o MESMO handler sem duplicar API,
 * disparamos o clique nativo no próprio elemento em vez de emitir um evento.
 *
 * O preventDefault() fica DENTRO do handler (não no template via .prevent) porque
 * o modificador Vue `.prevent` cancela a ação padrão ANTES de chamar o handler.
 * Assim, em um card não-clicável, a prevenção não correria e Enter/Space de
 * descendentes focáveis (botões, inputs, checkboxes) funcionariam normalmente.
 */
function onActivate(event: KeyboardEvent) {
  if (!props.clickable) return
  event.preventDefault()
  ;(event.currentTarget as HTMLElement).click()
}
</script>

<template>
  <div
    :class="classList"
    :role="clickable ? 'button' : undefined"
    :tabindex="clickable ? 0 : undefined"
    @keydown.enter="onActivate"
    @keydown.space="onActivate"
  >
    <div v-if="loading" class="veo-card__loader" aria-live="polite">
      <VeoSpinner size="lg" />
    </div>

    <header v-if="hasHeader" class="veo-card__header">
      <div class="veo-card__header-text">
        <h3 v-if="title" class="veo-card__title">{{ title }}</h3>
        <p v-if="caption" class="veo-card__caption">{{ caption }}</p>
      </div>
      <div v-if="hasHeaderActions" class="veo-card__header-actions">
        <slot name="header-actions"></slot>
      </div>
    </header>

    <div class="veo-card__body">
      <slot></slot>
    </div>

    <footer v-if="hasFooter" class="veo-card__footer">
      <slot name="footer"></slot>
    </footer>
  </div>
</template>

<style lang="scss">
.veo-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-md);
  overflow: hidden;

  &__loader {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: color-mix(in srgb, var(--veo-bg-surface) 65%, transparent);
    z-index: 1;
    border-radius: inherit;
  }

  &__header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--veo-space-4);
    padding: var(--veo-space-5) var(--veo-space-5) 0;
  }

  &__header-text {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
    flex: 1;
    min-width: 0;
  }

  &__title {
    @include text-body-semibold;
    color: var(--veo-text-primary);
    margin: 0;
  }

  &__caption {
    @include text-body-small;
    color: var(--veo-text-muted);
    margin: 0;
  }

  &__header-actions {
    display: flex;
    align-items: center;
    gap: var(--veo-space-2);
    flex-shrink: 0;
  }

  &__body {
    flex: 1;
    padding: var(--veo-space-5);
  }

  &__footer {
    padding: var(--veo-space-4) var(--veo-space-5);
    border-top: 1px solid var(--veo-border-default);
  }

  // — Modificadores
  &.-no-padding &__body {
    padding: 0;
  }

  &.-no-padding &__header {
    padding: var(--veo-space-5);
    padding-bottom: 0;
  }

  &.-transparent {
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  &.-flat {
    box-shadow: none;
    border-color: var(--veo-border-default);
  }

  &.-loading {
    pointer-events: none;
  }

  &.-clickable {
    cursor: pointer;
  }

  &.-variant-elevated {
    box-shadow: var(--veo-shadow-lg);
  }

  &.-variant-glass {
    @include glass-surface(68%, 16px);
  }

  &.-variant-outlined {
    border-width: 1px;
    border-color: var(--veo-border-strong);
  }

  &.-accent-primary {
    @include accent-line(var(--veo-card-accent-primary));
  }

  &.-accent-secondary {
    @include accent-line(var(--veo-card-accent-secondary));
  }

  &.-accent-tertiary {
    @include accent-line(var(--veo-card-accent-tertiary));
  }

  &.-accent-quaternary {
    @include accent-line(var(--veo-card-accent-quaternary));
  }

  &.-glow-on-hover:hover:not(.-loading) {
    box-shadow:
      var(--veo-shadow-lg),
      0 0 40px -12px color-mix(in srgb, var(--veo-brand-default) 38%, transparent);
  }

  @include reduced-motion {
    &.-glow-on-hover:hover:not(.-loading) {
      box-shadow: var(--veo-shadow-lg);
    }

    &.-variant-glass {
      backdrop-filter: none;
      -webkit-backdrop-filter: none;
      background-color: var(--veo-bg-surface);
    }
  }
}
</style>
