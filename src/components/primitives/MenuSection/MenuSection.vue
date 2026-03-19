<script setup lang="ts">
/**
 * VeoMenuSection — Cabeçalho de grupo na sidebar
 * Figma: node 41:273
 * Font: Family/Mono-Data, Size/xxs (11px), text-disabled
 * Sempre uppercase no Figma.
 */
defineProps<{ text?: string }>()
</script>

<template>
  <div
    class="flex flex-col items-center justify-center pb-[2px] pl-3 pt-3 w-full"
    role="presentation"
    aria-hidden="true"
  >
    <p class="font-mono font-regular text-mono-xs text-disabled w-full leading-[14px]">
      {{ text ?? 'MENU SECTION' }}
    </p>
  </div>
</template>
