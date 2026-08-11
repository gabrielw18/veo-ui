<script setup lang="ts">
import { computed } from 'vue'

// @solar-icons/vue 2.x: ícone fixo no estilo Linear, então importa direto do
// subpath `/linear` (tree-shakeable) em vez do barrel dinâmico — não precisa
// de prop `weight` em runtime.
import { ShieldWarningIcon as ShieldWarning } from '@solar-icons/vue/linear'

import type { ConnectionChipProps } from './ConnectionChip.types'

const props = withDefaults(defineProps<ConnectionChipProps>(), {
  status:       'ok',
  missingScope: false,
})

const classList = computed(() => [`-${props.status}`])
</script>

<template>
  <span class="veo-connection-chip" :class="classList">
    <span class="veo-connection-chip__dot" aria-hidden="true"></span>
    <span class="veo-connection-chip__label">{{ label }}</span>
    <component
      :is="ShieldWarning"
      v-if="missingScope"
      :size="12"
      class="veo-connection-chip__warning"
      :title="scopeHint"
      role="img"
      :aria-label="scopeHint"
    />
  </span>
</template>

<style lang="scss">
.veo-connection-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px 3px 8px;
  border-radius: 999px;
  border: 1px solid var(--veo-border-default);
  background: var(--veo-bg-surface-2);
  font-size: 12px;
  line-height: 16px;
  color: var(--veo-text-secondary);
  white-space: nowrap;

  &__dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    flex-shrink: 0;
  }

  &.-ok &__dot {
    background: var(--veo-accent-default);
    box-shadow: 0 0 0 1px var(--veo-border-default);
  }

  &.-error &__dot {
    background: var(--veo-status-error);
  }

  &.-warning &__dot {
    background: var(--veo-status-warning);
  }

  &__warning {
    flex-shrink: 0;
    color: var(--veo-status-warning);
  }
}
</style>
