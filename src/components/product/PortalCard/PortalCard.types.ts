export type PortalSlug   = 'olx' | 'webmotors' | 'icarros' | 'mercadolivre'
export type PortalStatus = 'active' | 'error' | 'inactive'

export interface PortalCardProps {
  name: string
  slug: PortalSlug
  status: PortalStatus
  activeListings: number
  lastSync?: string
}

export interface PortalCardEmits {
  (e: 'configure'): void
  (e: 'sync'): void
}
