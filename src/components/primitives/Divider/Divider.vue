<script setup lang="ts">
/**
 * VeoDivider — separador horizontal ou vertical
 */
defineProps<{ vertical?: boolean; label?: string }>()
</script>

<template>
  <div
    v-if="!label"
    :class="vertical
      ? 'inline-block self-stretch w-px bg-border-default mx-2'
      : 'w-full h-px bg-border-default my-2'"
    role="separator"
    aria-hidden="true"
  />

  <!-- Com label central -->
  <div
    v-else
    class="flex items-center gap-3 w-full my-2"
    role="separator"
  >
    <span class="flex-1 h-px bg-border-default" aria-hidden="true" />
    <span class="font-mono text-mono-xs text-disabled whitespace-nowrap">{{ label }}</span>
    <span class="flex-1 h-px bg-border-default" aria-hidden="true" />
  </div>
</template>
