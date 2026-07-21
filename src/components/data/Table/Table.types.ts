export type TableSortDirection = 'asc' | 'desc' | null

export interface TableColumn<T = Record<string, unknown>> {
  key: string
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  width?: string
  render?: (row: T, col: TableColumn<T>) => unknown
}

export interface TableProps<T = Record<string, unknown>> {
  columns: TableColumn<T>[]
  rows: T[]
  rowKey?: string
  loading?: boolean
  selectable?: boolean
  selectedRows?: unknown[]
  emptyTitle?: string
  emptyDescription?: string
  sortKey?: string
  sortDirection?: TableSortDirection
  /** Torna as linhas focáveis e ativáveis por teclado (Enter/Espaço disparam `row-click`). Ligue quando o consumidor escutar `row-click`. */
  interactiveRows?: boolean
}

export interface TableEmits<T = Record<string, unknown>> {
  (e: 'sort', key: string, direction: TableSortDirection): void
  (e: 'row-click', row: T): void
  (e: 'update:selectedRows', rows: unknown[]): void
}
