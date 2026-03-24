export interface EmptyStateProps {
  icon?: string
  title: string
  description?: string
  actionLabel?: string
}

export interface EmptyStateEmits {
  (e: 'action'): void
}
