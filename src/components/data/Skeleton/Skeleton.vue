<script setup lang="ts">
import { computed } from 'vue'

import type { SkeletonProps } from './Skeleton.types'

const props = withDefaults(defineProps<SkeletonProps>(), {
  variant:  'rect',
  animated: true,
  lines:    1,
})

function px(val: string | number | undefined, fallback: string) {
  if (val === undefined) return fallback
  return typeof val === 'number' ? `${val}px` : val
}

const singleStyle = computed(() => ({
  width:  px(props.width, '100%'),
  height: px(props.height, props.variant === 'text' ? '16px' : props.variant === 'circle' || props.variant === 'avatar' ? '40px' : '24px'),
}))

const classList = computed(() => [
  'veo-skeleton',
  `-${props.variant}`,
  props.animated && '-animated',
].filter(Boolean))
</script>

<template>
  <div class="veo-skeleton-wrapper" :aria-busy="true" aria-label="Carregando">
    <template v-if="variant === 'text' && lines > 1">
      <span
        v-for="i in lines"
        :key="i"
        :class="classList"
        :style="{ ...singleStyle, width: i === lines ? '70%' : '100%' }"
      ></span>
    </template>
    <span v-else :class="classList" :style="singleStyle"></span>
  </div>
</template>

<style lang="scss">
.veo-skeleton-wrapper {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-2);
}

.veo-skeleton {
  display: block;
  background-color: var(--veo-bg-surface-3);
  border-radius: var(--veo-radius-xs);

  &.-text    { border-radius: var(--veo-radius-xs); }
  &.-rect    { border-radius: var(--veo-radius-sm); }
  &.-circle,
  &.-avatar  { border-radius: var(--veo-radius-full); }

  &.-animated {
    background: linear-gradient(
      90deg,
      var(--veo-bg-surface-3) 25%,
      var(--veo-bg-surface-2) 50%,
      var(--veo-bg-surface-3) 75%
    );
    background-size: 400% 100%;
    animation: veo-shimmer 1.6s ease-in-out infinite;
  }
}

@keyframes veo-shimmer {
  0%   { background-position: 100% 0; }
  100% { background-position: -100% 0; }
}
</style>
