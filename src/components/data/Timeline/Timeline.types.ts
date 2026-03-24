export interface TimelineItem {
  id: string
  title: string
  description?: string
  time: string
  icon?: string
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info'
}

export interface TimelineProps {
  items: TimelineItem[]
  loading?: boolean
}
