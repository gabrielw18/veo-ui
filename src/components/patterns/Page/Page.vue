<script setup lang="ts">
/**
 * VeoPage — shell de uma página inteira: largura, calha e ritmo vertical.
 *
 * Existe porque esses três valores viviam em classes CSS soltas no app
 * (`.panel-page`, `.panel-content`), aplicadas como string. String em `class`
 * não tem contrato: um nome errado não gera erro de tipo nem warn, só uma
 * página sem respiro. Como componente, o nome errado quebra no `vue-tsc`.
 *
 * A API é estrita de propósito — nenhuma prop de espaçamento, largura ou
 * padding. Era a liberdade de "ajustar o respiro aqui" que produzia telas
 * divergentes entre si.
 */
import { computed, useSlots } from 'vue'

import VeoPageHeader from '../PageHeader/PageHeader.vue'

import type { PageProps } from './Page.types'

const props = withDefaults(defineProps<PageProps>(), {
  fluid:            false,
  reserveBottomBar: false,
})

const slots = useSlots()

const classList = computed(() => [
  'veo-page',
  props.fluid && '-fluid',
  props.reserveBottomBar && '-reserve-bottom-bar',
].filter(Boolean))

/*
 * Header só existe se houver conteúdo para ele. Sem esta guarda, uma página
 * sem título renderizaria um <header> vazio e o gap do stack abriria um
 * buraco de 24px no topo.
 */
const hasHeader = computed(() => Boolean(props.title || slots.header || slots.title))
</script>

<template>
  <div :class="classList">
    <div class="veo-page__inner">
      <slot
        v-if="hasHeader"
        name="header"
      >
        <VeoPageHeader
          :title="title ?? ''"
          :caption="caption"
        >
          <template
            v-if="$slots.title"
            #title
          >
            <slot name="title"></slot>
          </template>
          <template
            v-if="$slots.caption"
            #caption
          >
            <slot name="caption"></slot>
          </template>
          <template
            v-if="$slots.meta"
            #meta
          >
            <slot name="meta"></slot>
          </template>
          <template
            v-if="$slots.actions"
            #actions
          >
            <slot name="actions"></slot>
          </template>
        </VeoPageHeader>
      </slot>

      <slot></slot>
    </div>
  </div>
</template>

<style lang="scss">
.veo-page {
  box-sizing: border-box;
  width: 100%;
  max-width: var(--veo-page-max-width, var(--veo-layout-max-width-xl));
  margin-inline: auto;
  padding: var(--veo-space-6);

  &.-fluid {
    max-width: none;
  }

  &.-reserve-bottom-bar {
    padding-bottom: 4.5rem;
  }

  &__inner {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-6);
    min-width: 0;
  }
}

@media (max-width: 1023px) {
  .veo-page {
    padding-inline: var(--veo-space-4);
  }
}
</style>
