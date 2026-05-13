import type { ChartDataset, ChartOptions } from 'chart.js'

export type VeoChartType = 'bar' | 'line'

export interface VeoChartBaseProps<TType extends VeoChartType> {
  labels: string[]
  datasets: ChartDataset<TType>[]
  options?: ChartOptions<TType>
  /** Altura do bloco em px (número) ou string CSS (`320px`, `16rem`). */
  height?: number | string
}
