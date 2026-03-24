export type StatsCardTrend = 'up' | 'down' | 'neutral'

export interface StatsCardProps {
  label: string
  value: string | number
  icon?: string
  trend?: StatsCardTrend
  trendValue?: string
  trendLabel?: string
  loading?: boolean
}
