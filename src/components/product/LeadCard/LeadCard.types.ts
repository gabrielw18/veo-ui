export type LeadStatus  = 'new' | 'contacted' | 'qualified' | 'lost'
export type LeadChannel = 'whatsapp' | 'olx' | 'webmotors' | 'site' | 'icarros'

export interface LeadCardProps {
  id: string
  name: string
  vehicle: string
  channel: LeadChannel
  time: string
  status: LeadStatus
}

export interface LeadCardEmits {
  (e: 'click', id: string): void
}
