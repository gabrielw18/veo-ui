export interface DataListItem {
  label: string
  value?: string | number
  icon?: string
}

export interface DataListProps {
  items?: DataListItem[]
  columns?: 1 | 2 | 3
  loading?: boolean
}
