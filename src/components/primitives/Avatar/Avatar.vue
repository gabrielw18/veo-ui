<script setup lang="ts">
/**
 * VeoAvatar — Avatar com iniciais ou imagem
 * Usado no user card da sidebar e em leads
 */
type AvatarSize    = 'xs' | 'sm' | 'md' | 'lg'
type AvatarVariant = 'brand' | 'green' | 'amber' | 'purple' | 'gray'

interface Props {
  src?:      string
  alt?:      string
  initials?: string
  size?:     AvatarSize
  variant?:  AvatarVariant
  rounded?:  'full' | 'md'
}

const props = withDefaults(defineProps<Props>(), {
  size:    'md',
  variant: 'brand',
  rounded: 'md',
})

const sizeClass: Record<AvatarSize, string> = {
  xs: 'size-6  text-mono-xxs',
  sm: 'size-8  text-mono-xs',
  md: 'size-9  text-label-sm',
  lg: 'size-12 text-label-lg',
}

const variantClass: Record<AvatarVariant, string> = {
  brand:  'bg-gradient-to-br from-blue-600 to-cyan-500 text-white',
  green:  'bg-gradient-to-br from-green-600 to-green-400 text-white',
  amber:  'bg-gradient-to-br from-amber-500 to-amber-400 text-white',
  purple: 'bg-gradient-to-br from-purple-700 to-purple-400 text-white',
  gray:   'bg-bg-surface3 text-secondary',
}

// Extrai até 2 iniciais do nome
function getInitials(text: string): string {
  return text
    .split(' ')
    .slice(0, 2)
    .map(w => w[0])
    .join('')
    .toUpperCase()
}
</script>

<template>
  <div
    class="flex items-center justify-center shrink-0 overflow-hidden font-display font-bold"
    :class="[
      sizeClass[size],
      rounded === 'full' ? 'rounded-full' : 'rounded-md',
      !src ? variantClass[variant] : 'bg-bg-surface3',
    ]"
  >
    <img
      v-if="src"
      :src="src"
      :alt="alt ?? initials ?? ''"
      class="size-full object-cover"
    />
    <span v-else aria-hidden="true">
      {{ initials ? getInitials(initials) : '?' }}
    </span>
  </div>
</template>
