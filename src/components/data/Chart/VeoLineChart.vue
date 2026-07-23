<script setup lang="ts">
import { computed } from 'vue'

import { Line } from 'vue-chartjs'

import { ensureChartRegistered } from './chartRegister'
import { applyThemedLineDatasets, defaultCartesianOptions, mergeChartOptions } from './chartTheme'
import { useChartThemeTick } from './useChartThemeTick'

import type { VeoChartBaseProps } from './Chart.types'
import type { ChartData, ChartDataset, ChartOptions } from 'chart.js'

ensureChartRegistered()

const props = withDefaults(defineProps<VeoChartBaseProps<'line'>>(), {
  height: 240,
})

const themeTick = useChartThemeTick()

const wrapperStyle = computed(() => ({
  height: typeof props.height === 'number' ? `${props.height}px` : props.height,
}))

const chartData = computed<ChartData<'line'>>(() => {
  void themeTick.value
  return {
    labels:   props.labels,
    datasets: applyThemedLineDatasets(props.datasets as ChartDataset<'line'>[], {
      fill:      false,
      fillAlpha: 0.14,
    }),
  }
})

const chartOptions = computed(() => {
  void themeTick.value
  const base = defaultCartesianOptions() as ChartOptions<'bar' | 'line'>
  return mergeChartOptions(base, props.options as ChartOptions<'bar' | 'line'>) as ChartOptions<'line'>
})
</script>

<template>
  <div
    class="veo-chart veo-chart--line"
    :style="wrapperStyle"
  >
    <Line
      :data="chartData"
      :options="chartOptions"
    />
  </div>
</template>

<style lang="scss">
.veo-chart {
  position: relative;
  width: 100%;
  min-height: 0;

  // estilo não é scoped: seletor descendente pela classe raiz, não :deep()
  canvas {
    max-width: 100%;
  }
}
</style>
