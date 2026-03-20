<script setup lang="ts">
import { computed } from 'vue'

import type { AvatarRoundedProps } from './AvatarRounded.types'

const props = withDefaults(defineProps<AvatarRoundedProps>(), {
  size:       'lg',
  showStatus: false,
})

const classList = computed(() => [`-${props.size}`])
</script>

<template>
  <div class="veo-avatar-rounded" :class="classList">
    <img
      v-if="src"
      :src="src"
      :alt="initials ?? ''"
      class="veo-avatar-rounded__img"
    />
    <div v-else class="veo-avatar-rounded__initials">
      {{ initials }}
    </div>
    <span v-if="showStatus" class="veo-avatar-rounded__status" aria-hidden="true"></span>
  </div>
</template>

<style lang="scss">
.veo-avatar-rounded {
  position: relative;
  flex-shrink: 0;

  &.-sm { width: 24px; height: 24px; }
  &.-md { width: 32px; height: 32px; }
  &.-lg { width: 38px; height: 38px; }

  &__img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: var(--veo-radius-full);
  }

  &__initials {
    width: 100%;
    height: 100%;
    border-radius: var(--veo-radius-full);
    border: 2px solid var(--veo-border-default);
    background-color: var(--veo-bg-base);
    color: var(--veo-text-secondary);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &.-sm &__initials { @include text-body-small-bold; }
  &.-md &__initials { @include text-body-bold; }
  &.-lg &__initials { @include text-heading-h6; }

  // Status dot is offset outside the circle (-2px) so no overflow:hidden on parent
  &__status {
    position: absolute;
    top: -2px;
    right: -2px;
    border-radius: var(--veo-radius-full);
    background-color: var(--veo-status-success);
    border: 1.5px solid var(--veo-bg-base);
    z-index: 1;
  }

  &.-sm &__status { width: 10px; height: 10px; }
  &.-md &__status { width: 11px; height: 11px; }
  &.-lg &__status { width: 12px; height: 12px; }
}
</style>
