export type LeadEventType =
  | 'created'
  | 'contacted'
  | 'message'
  | 'call'
  | 'qualified'
  | 'lost'
  | 'won'
  | 'note'
  | 'visit'

export interface LeadTimelineEvent {
  id: string
  type: LeadEventType
  title: string
  description?: string
  author?: string
  time: string
}

export interface LeadTimelineProps {
  events: LeadTimelineEvent[]
  loading?: boolean
}
