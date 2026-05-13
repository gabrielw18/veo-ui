import type { ChartDataset, ChartOptions } from 'chart.js'

const CHART_COLOR_VARS = ['--veo-chart-color-1', '--veo-chart-color-2', '--veo-chart-color-3', '--veo-chart-color-4'] as const
const DEFAULT_COLORS = ['#2F6FED', '#0096AA', '#16A34A', '#4D8EFF'] as const

export function readChartCssVar(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return raw || fallback
}

export function seriesColorAt(i: number): string {
  const key = CHART_COLOR_VARS[i % CHART_COLOR_VARS.length]!
  const fb = DEFAULT_COLORS[i % DEFAULT_COLORS.length]!
  return readChartCssVar(key, fb)
}

export function chartGridColor(): string {
  return readChartCssVar('--veo-chart-grid', 'rgba(148, 163, 184, 0.25)')
}

export function chartTickColor(): string {
  return readChartCssVar('--veo-chart-text', 'rgba(71, 85, 105, 0.9)')
}

export function withAlpha(color: string, alpha: number): string {
  const c = color.trim()
  const m6 = /^#([\da-f]{6})$/i.exec(c)
  if (m6) {
    const h = m6[1]!
    const r = Number.parseInt(h.slice(0, 2), 16)
    const g = Number.parseInt(h.slice(2, 4), 16)
    const b = Number.parseInt(h.slice(4, 6), 16)
    return `rgba(${r},${g},${b},${alpha})`
  }
  const m3 = /^#([\da-f]{3})$/i.exec(c)
  if (m3) {
    const h = m3[1]!
    const r = Number.parseInt(h[0]! + h[0]!, 16)
    const g = Number.parseInt(h[1]! + h[1]!, 16)
    const b = Number.parseInt(h[2]! + h[2]!, 16)
    return `rgba(${r},${g},${b},${alpha})`
  }
  if (c.startsWith('rgb(')) {
    return c.replace(/^rgb\(/, 'rgba(').replace(/\)$/, `, ${alpha})`)
  }
  return c
}

export function applyThemedBarDatasets(datasets: ChartDataset<'bar'>[]): ChartDataset<'bar'>[] {
  return datasets.map((ds, i) => {
    const border = (ds.borderColor as string | undefined) ?? seriesColorAt(i)
    const bg =
      (ds.backgroundColor as string | undefined) ??
      withAlpha(typeof border === 'string' ? border : seriesColorAt(i), 0.28)
    return { ...ds, borderColor: border, backgroundColor: bg }
  })
}

export function applyThemedLineDatasets(
  datasets: ChartDataset<'line'>[],
  opts: { fill: boolean; fillAlpha: number },
): ChartDataset<'line'>[] {
  return datasets.map((ds, i) => {
    const border = (ds.borderColor as string | undefined) ?? seriesColorAt(i)
    const base = typeof border === 'string' ? border : seriesColorAt(i)
    const fill = ds.fill ?? opts.fill
    const backgroundColor =
      (ds.backgroundColor as string | undefined) ??
      (fill ? withAlpha(base, opts.fillAlpha) : undefined)
    return {
      ...ds,
      borderColor:  border,
      backgroundColor,
      fill,
      tension: ds.tension ?? 0.28,
    }
  })
}

export function defaultCartesianOptions(): ChartOptions<'bar' | 'line'> {
  const grid = chartGridColor()
  const text = chartTickColor()
  return {
    responsive:          true,
    maintainAspectRatio: false,
    interaction:       { mode: 'index', intersect: false },
    plugins:             {
      legend: {
        labels: { color: text, usePointStyle: true, boxWidth: 8 },
      },
    },
    scales: {
      x: {
        ticks:  { color: text },
        grid:   { color: grid },
        border: { color: grid },
      },
      y: {
        ticks:  { color: text },
        grid:   { color: grid },
        border: { color: grid },
      },
    },
  }
}

export function mergeChartOptions(
  base: ChartOptions<'bar' | 'line'>,
  user?: ChartOptions<'bar' | 'line'>,
): ChartOptions<'bar' | 'line'> {
  if (!user) return base
  const b = base
  return {
    ...b,
    ...user,
    plugins: { ...b.plugins, ...user.plugins },
    scales: {
      ...b.scales,
      ...user.scales,
      x: {
        ...b.scales?.x,
        ...user.scales?.x,
        ticks:  { ...b.scales?.x?.ticks, ...user.scales?.x?.ticks },
        grid:   { ...b.scales?.x?.grid, ...user.scales?.x?.grid },
        border: { ...b.scales?.x?.border, ...user.scales?.x?.border },
      },
      y: {
        ...b.scales?.y,
        ...user.scales?.y,
        ticks:  { ...b.scales?.y?.ticks, ...user.scales?.y?.ticks },
        grid:   { ...b.scales?.y?.grid, ...user.scales?.y?.grid },
        border: { ...b.scales?.y?.border, ...user.scales?.y?.border },
      },
    },
  } as unknown as ChartOptions<'bar' | 'line'>
}
