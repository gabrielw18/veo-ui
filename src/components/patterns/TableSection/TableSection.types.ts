export type TableSectionGap = 'sm' | 'md' | 'lg'

export type TableSectionTitleTag = 'h2' | 'h3' | 'h4'

export interface TableSectionProps {
  title?: string
  subtitle?: string
  eyebrow?: string
  gap?: TableSectionGap
  selectedCount?: number
  titleTag?: TableSectionTitleTag
}

export interface TableSectionSlots {
  title?: () => unknown
  subtitle?: () => unknown
  actions?: () => unknown
  filters?: () => unknown
  'filter-actions'?: () => unknown
  'bulk-actions'?: () => unknown
  default?: () => unknown
  footer?: () => unknown
}
