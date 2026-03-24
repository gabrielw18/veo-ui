export interface PaginationProps {
  modelValue: number
  total: number
  perPage?: number
  siblingCount?: number
  showEdges?: boolean
}

export interface PaginationEmits {
  (e: 'update:modelValue', page: number): void
  (e: 'change', page: number): void
}
