<script setup lang="ts">
import { computed } from 'vue'

import VeoAvatarRounded from './AvatarRounded.vue'

import type { AvatarStackProps } from './AvatarStack.types'

const props = withDefaults(defineProps<AvatarStackProps>(), {
  size: 'lg',
})

const classList = computed(() => [`-${props.size}`])
</script>

<template>
  <div class="veo-avatar-stack" :class="classList">
    <div
      v-for="(avatar, index) in avatars"
      :key="index"
      class="veo-avatar-stack__item"
    >
      <VeoAvatarRounded
        :src="avatar.src"
        :initials="avatar.initials"
        :size="size"
      />
    </div>
  </div>
</template>

<style lang="scss">
.veo-avatar-stack {
  display: inline-flex;
  align-items: center;

  &__item {
    border-radius: var(--veo-radius-full);

    // Separation ring between overlapping avatars
    & + & {
      box-shadow: 0 0 0 2px var(--veo-bg-base);
    }
  }

  &.-sm &__item + &__item { margin-left: -8px; }
  &.-md &__item + &__item { margin-left: -10px; }
  &.-lg &__item + &__item { margin-left: -12px; }
}
</style>
