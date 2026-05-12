export type ActivityEventType =
  | 'created'
  | 'message'
  | 'call'
  | 'qualified'
  | 'lost'
  | 'won'
  | 'note'
  | 'visit'
  | 'custom'

export interface ActivityTimelineEvent {
  id: string
  type: ActivityEventType
  title: string
  description?: string
  author?: string
  time: string
  icon?: string
  color?: string
}

export interface ActivityTimelineProps {
  events: ActivityTimelineEvent[]
  loading?: boolean
  authorPrefix?: string
}
