<script setup lang="ts">
import { computed } from 'vue'

import type { ColProps } from './Col.types'

const props = withDefaults(defineProps<ColProps>(), {
  span: 12,
})

const style = computed(() => {
  const s: Record<string, string> = {
    '--veo-col-span': String(props.span),
  }
  if (props.spanSm != null)  s['--veo-col-span-sm'] = String(props.spanSm)
  if (props.spanMd != null)  s['--veo-col-span-md'] = String(props.spanMd)
  if (props.spanLg != null)  s['--veo-col-span-lg'] = String(props.spanLg)
  if (props.spanXl != null)  s['--veo-col-span-xl'] = String(props.spanXl)
  if (props.span2xl != null) s['--veo-col-span-2xl'] = String(props.span2xl)
  return s
})

const classList = computed(() => ['veo-col'])
</script>

<template>
  <div :class="classList" :style="style">
    <slot></slot>
  </div>
</template>

<style lang="scss">
.veo-col {
  grid-column: span var(--veo-col-span, 12);
  min-width: 0;
  box-sizing: border-box;
}

@include breakpoint('sm') {
  .veo-col {
    grid-column: span var(--veo-col-span-sm, var(--veo-col-span, 12));
  }
}

@include breakpoint('md') {
  .veo-col {
    grid-column: span var(--veo-col-span-md, var(--veo-col-span-sm, var(--veo-col-span, 12)));
  }
}

@include breakpoint('lg') {
  .veo-col {
    grid-column: span
      var(
        --veo-col-span-lg,
        var(--veo-col-span-md, var(--veo-col-span-sm, var(--veo-col-span, 12)))
      );
  }
}

@include breakpoint('xl') {
  .veo-col {
    grid-column: span
      var(
        --veo-col-span-xl,
        var(
          --veo-col-span-lg,
          var(--veo-col-span-md, var(--veo-col-span-sm, var(--veo-col-span, 12)))
        )
      );
  }
}

@include breakpoint('2xl') {
  .veo-col {
    grid-column: span
      var(
        --veo-col-span-2xl,
        var(
          --veo-col-span-xl,
          var(
            --veo-col-span-lg,
            var(--veo-col-span-md, var(--veo-col-span-sm, var(--veo-col-span, 12)))
          )
        )
      );
  }
}
</style>
