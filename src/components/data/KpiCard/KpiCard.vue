<script setup lang="ts">
import { computed } from 'vue'

import { VeoSkeleton } from '@/components/data/Skeleton'
import { VeoBadge } from '@/components/primitives/Badge'
import { VeoIconBox } from '@/components/primitives/IconBox'

import type { KpiCardProps } from './KpiCard.types'

const props = withDefaults(defineProps<KpiCardProps>(), {
  iconVariant:            'brand',
  loading:                false,
  sparklineHighlightLast: false,
})

const iconBoxVariantMap = {
  brand: 'blue',
  green: 'green',
  amber: 'amber',
  red:   'red',
  cyan:  'ghost',
} as const

const iconBoxVariant = computed(() => iconBoxVariantMap[props.iconVariant])

const changePositive = computed(() => props.change !== undefined && props.change >= 0)

const badgeVariant = computed(() => changePositive.value ? 'green' : 'red')

const changeLabel = computed(() => {
  if (props.change === undefined) return ''
  const sign = props.change >= 0 ? '+' : ''
  return `${sign}${props.change}%`
})

const rootClass = computed(() => [
  'veo-kpi-card',
  props.accent        && `-accent-${props.accent}`,
  props.glowOnHover   && '-glow-on-hover',
  props.monoValue     && '-mono-value',
  props.sparklinePoints?.length && '-has-sparkline',
].filter(Boolean))

const sparklineMax = computed(() => {
  if (!props.sparklinePoints?.length) return 1
  return Math.max(...props.sparklinePoints, 1)
})
</script>

<template>
  <div :class="rootClass">
    <div class="veo-kpi-card__top">
      <VeoIconBox
        v-if="icon"
        :icon="icon"
        :variant="iconBoxVariant"
        :gradient="iconGradient"
        weight="Bold"
      />
      <div v-else class="veo-kpi-card__icon-placeholder"></div>

      <template v-if="change !== undefined">
        <VeoSkeleton v-if="loading" width="52" height="20" />
        <VeoBadge
          v-else
          :variant="badgeVariant"
          :label="changeLabel"
          :show-bullet="false"
          size="sm"
        />
      </template>
    </div>

    <div class="veo-kpi-card__body">
      <VeoSkeleton v-if="loading" width="120" height="36" />
      <p v-else class="veo-kpi-card__value">{{ value }}</p>
    </div>

    <div
      v-if="sparklinePoints?.length && !loading"
      class="veo-kpi-card__sparkline"
      aria-hidden="true"
    >
      <span
        v-for="(point, index) in sparklinePoints"
        :key="index"
        class="veo-kpi-card__spark-bar"
        :class="sparklineHighlightLast && index === sparklinePoints.length - 1 && '-last'"
        :style="{ height: `${Math.max(8, (point / sparklineMax) * 100)}%` }"
      ></span>
    </div>

    <div v-if="$slots.chart && !loading" class="veo-kpi-card__chart">
      <slot name="chart"></slot>
    </div>

    <div class="veo-kpi-card__footer">
      <span class="veo-kpi-card__label">{{ label }}</span>
      <span v-if="changePeriod && !loading" class="veo-kpi-card__period">{{ changePeriod }}</span>
    </div>
  </div>
</template>

<style lang="scss">
.veo-kpi-card {
  display: flex;
  flex-direction: column;
  gap: var(--veo-space-3);
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: var(--veo-space-5);
  overflow: hidden;
  background-color: var(--veo-bg-surface);
  border: 1px solid var(--veo-border-default);
  border-radius: var(--veo-radius-2xl);

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--veo-space-3);
  }

  &__icon-placeholder {
    width: 40px;
    height: 40px;
    flex-shrink: 0;
  }

  &__body {
    display: flex;
    align-items: baseline;
  }

  &__value {
    font-family: var(--veo-font-display);
    font-size: var(--veo-font-size-2xl);
    font-weight: var(--veo-font-weight-black);
    color: var(--veo-text-primary);
    line-height: 1;
    margin: 0;
  }

  &__footer {
    display: flex;
    flex-direction: column;
    gap: var(--veo-space-1);
  }

  &__label {
    font-size: var(--veo-font-size-sm);
    color: var(--veo-text-muted);
    @include truncate;
  }

  &__period {
    font-family: var(--veo-font-mono);
    font-size: var(--veo-font-size-xs);
    color: var(--veo-text-disabled);
  }

  &__sparkline {
    display: flex;
    align-items: flex-end;
    gap: var(--veo-space-0-5);
    height: var(--veo-space-6);
    margin-top: calc(var(--veo-space-1) * -1);
  }

  &__spark-bar {
    flex: 1;
    min-height: var(--veo-space-1);
    border-radius: var(--veo-radius-xxs) var(--veo-radius-xxs) 0 0;
    background: color-mix(in srgb, var(--veo-brand-default) 55%, transparent);

    &.-last {
      background: var(--veo-accent-default);
    }
  }

  &__chart {
    margin-top: calc(var(--veo-space-1) * -1);
  }

  &.-mono-value .veo-kpi-card__value {
    font-family: var(--veo-font-mono);
    font-weight: var(--veo-font-weight-bold);
    letter-spacing: var(--veo-letter-spacing-xs);
  }

  &.-accent-primary {
    @include accent-line(var(--veo-card-accent-primary));
  }

  &.-accent-secondary {
    @include accent-line(var(--veo-card-accent-secondary));
  }

  &.-accent-tertiary {
    @include accent-line(var(--veo-card-accent-tertiary));
  }

  &.-accent-quaternary {
    @include accent-line(var(--veo-card-accent-quaternary));
  }

  &.-glow-on-hover:hover {
    box-shadow:
      var(--veo-shadow-md),
      0 0 36px -12px color-mix(in srgb, var(--veo-brand-default) 35%, transparent);
  }

  @include reduced-motion {
    &.-glow-on-hover:hover {
      box-shadow: var(--veo-shadow-md);
    }
  }
}
</style>
