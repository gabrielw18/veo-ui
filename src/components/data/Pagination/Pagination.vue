<script setup lang="ts">
import { computed } from 'vue'

import { VeoIcon } from '@/components/primitives/Icon'

import type { PaginationEmits, PaginationProps } from './Pagination.types'

const props = withDefaults(defineProps<PaginationProps>(), {
  perPage:      10,
  siblingCount: 1,
  showEdges:    true,
})

const emit = defineEmits<PaginationEmits>()

const totalPages = computed(() => {
  const total = Number(props.total) || 0
  const perPage = Number(props.perPage) || 10
  return Math.max(1, Math.ceil(total / perPage))
})

const pages = computed<(number | '...')[]>(() => {
  const current   = props.modelValue
  const total     = totalPages.value
  const siblings  = props.siblingCount
  const result: (number | '...')[] = []

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const left  = Math.max(2, current - siblings)
  const right = Math.min(total - 1, current + siblings)

  result.push(1)
  if (left > 2) result.push('...')
  for (let i = left; i <= right; i++) result.push(i)
  if (right < total - 1) result.push('...')
  result.push(total)

  return result
})

function go(page: number) {
  if (page < 1 || page > totalPages.value || page === props.modelValue) return
  emit('update:modelValue', page)
  emit('change', page)
}
</script>

<template>
  <nav class="veo-pagination" aria-label="Paginação">
    <button
      class="veo-pagination__btn -prev"
      :disabled="modelValue <= 1"
      aria-label="Página anterior"
      @click="go(modelValue - 1)"
    >
      <VeoIcon icon="AltArrowLeft" :size="16" aria-hidden="true" />
    </button>

    <button
      v-for="(page, i) in pages"
      :key="`${page}-${i}`"
      class="veo-pagination__btn"
      :class="{ '-active': page === modelValue, '-ellipsis': page === '...' }"
      :disabled="page === '...'"
      :aria-current="page === modelValue ? 'page' : undefined"
      @click="page !== '...' ? go(page as number) : undefined"
    >
      {{ page }}
    </button>

    <button
      class="veo-pagination__btn -next"
      :disabled="modelValue >= totalPages"
      aria-label="Próxima página"
      @click="go(modelValue + 1)"
    >
      <VeoIcon icon="AltArrowRight" :size="16" aria-hidden="true" />
    </button>
  </nav>
</template>

<style lang="scss">
.veo-pagination {
  display: inline-flex;
  align-items: center;
  gap: var(--veo-space-1);

  &__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 32px;
    height: 32px;
    padding: 0 6px;
    border: 1px solid var(--veo-border-default);
    border-radius: var(--veo-radius-xs);
    background-color: var(--veo-bg-surface);
    @include text-body-small;
    color: var(--veo-text-secondary);
    cursor: pointer;
    transition:
      background-color var(--veo-transition-fast),
      border-color     var(--veo-transition-fast),
      color            var(--veo-transition-fast);
    font-family: var(--veo-font-body);

    @include focus-visible-ring;

    &:hover:not(:disabled):not(.-active):not(.-ellipsis) {
      background-color: var(--veo-bg-surface-2);
      border-color:     var(--veo-border-strong);
      color:            var(--veo-text-primary);
    }

    &.-active {
      background-color: var(--veo-brand-default);
      border-color:     var(--veo-brand-default);
      color:            var(--veo-text-on-brand);
      font-weight:      var(--veo-font-weight-semibold);
      cursor:           default;
    }

    &.-ellipsis {
      border-color:     transparent;
      background-color: transparent;
      cursor:           default;
      color:            var(--veo-text-muted);
    }

    &:disabled:not(.-ellipsis) {
      opacity: 0.4;
      pointer-events: none;
    }
  }
}
</style>
