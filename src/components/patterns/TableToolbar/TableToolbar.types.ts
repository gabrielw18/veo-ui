export interface TableToolbarProps {
  selectedCount?: number
}

export interface TableToolbarSlots {
  leading?: () => unknown
  filters?: () => unknown
  actions?: () => unknown
  'bulk-actions'?: () => unknown
}
