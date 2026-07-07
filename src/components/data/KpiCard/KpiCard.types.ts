import type { CardAccent } from '../../layout/Card/Card.types'

export type KpiCardVariant = 'brand' | 'green' | 'amber' | 'red' | 'cyan'

export type KpiCardIconGradient = 'primary' | 'secondary' | 'tertiary' | 'quaternary'

export interface KpiCardProps {
  label: string
  value: string | number
  icon?: string
  iconVariant?: KpiCardVariant
  /** Quando definido, o ícone usa fundo em gradiente (ignora a cor sólida do `iconVariant`). */
  iconGradient?: KpiCardIconGradient
  change?: number
  changePeriod?: string
  loading?: boolean
  accent?: CardAccent
  glowOnHover?: boolean
  monoValue?: boolean
  /** Mini bar sparkline rendered below the value when provided */
  sparklinePoints?: number[]
  /** When true, the last sparkline bar renders in the accent color to highlight the most recent point */
  sparklineHighlightLast?: boolean
}
