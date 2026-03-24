export type KpiCardVariant = 'brand' | 'green' | 'amber' | 'red' | 'cyan'

export interface KpiCardProps {
  label: string
  value: string | number
  icon?: string
  iconVariant?: KpiCardVariant
  change?: number
  changePeriod?: string
  loading?: boolean
}
