export type InquiryStatus = 'new' | 'active' | 'won' | 'lost'

export interface InquiryCardProps {
  id: string
  name: string
  subtitle?: string
  source?: string
  sourceLabel?: string
  sourceIcon?: string
  time?: string
  status?: InquiryStatus
  statusLabel?: string
  initials?: string
}

export interface InquiryCardEmits {
  (e: 'click', id: string): void
}
