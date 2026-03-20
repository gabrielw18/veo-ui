<script setup lang="ts">
import { computed } from 'vue'

import type { AvatarProps } from './Avatar.types'

const props = withDefaults(defineProps<AvatarProps>(), {
  size:       48,
  showStatus: false,
})

const classList = computed(() => [`-s${props.size}`])
</script>

<template>
  <div class="veo-avatar" :class="classList">
    <img
      v-if="src"
      :src="src"
      :alt="initials ?? ''"
      class="veo-avatar__img"
    />
    <div v-else class="veo-avatar__initials">
      {{ initials }}
    </div>
    <span v-if="showStatus" class="veo-avatar__status" aria-hidden="true"></span>
  </div>
</template>

<style lang="scss">
.veo-avatar {
  position: relative;
  flex-shrink: 0;

  // Sizes + radius scale
  &.-s16 { width: 16px; height: 16px; border-radius: var(--veo-radius-xs); }
  &.-s20 { width: 20px; height: 20px; border-radius: var(--veo-radius-xs); }
  &.-s24 { width: 24px; height: 24px; border-radius: var(--veo-radius-sm); }
  &.-s32 { width: 32px; height: 32px; border-radius: var(--veo-radius-md); }
  &.-s38 { width: 38px; height: 38px; border-radius: var(--veo-radius-md); }
  &.-s48 { width: 48px; height: 48px; border-radius: var(--veo-radius-lg); }
  &.-s56 { width: 56px; height: 56px; border-radius: var(--veo-radius-lg); }
  &.-s64 { width: 64px; height: 64px; border-radius: var(--veo-radius-lg); }

  &__img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: inherit;
    box-shadow: inset 0 0 0 1px var(--veo-border-default);
  }

  &__initials {
    width: 100%;
    height: 100%;
    border-radius: inherit;
    border: 2px solid var(--veo-border-default);
    background-color: var(--veo-bg-base);
    color: var(--veo-text-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  // Initials typography — varies by size
  &.-s16 &__initials,
  &.-s20 &__initials { @include text-body-ultra-small-bold; }
  &.-s24 &__initials { @include text-body-small-bold; }
  &.-s32 &__initials { @include text-body-large-bold; }
  &.-s38 &__initials,
  &.-s48 &__initials,
  &.-s56 &__initials { @include text-heading-h6; }
  &.-s64 &__initials { @include text-heading-h5; }

  &__status {
    position: absolute;
    top: 0;
    right: 0;
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-status-success);
    border: 1.5px solid var(--veo-bg-base);
  }

  // Status dot sizes
  &.-s16 &__status { width: 6px;  height: 6px;  }
  &.-s20 &__status { width: 8px;  height: 8px;  }
  &.-s24 &__status { width: 9px;  height: 9px;  }
  &.-s32 &__status { width: 10px; height: 10px; }
  &.-s38 &__status,
  &.-s48 &__status { width: 12px; height: 12px; }
  &.-s56 &__status { width: 14px; height: 14px; }
  &.-s64 &__status { width: 16px; height: 16px; }
}
</style>
