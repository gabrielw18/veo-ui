export type PortalRowSlug = 'olx' | 'webmotors' | 'icarros' | 'mercadolivre' | 'autoline'

export type PortalRowStatus = 'active' | 'error' | 'inactive' | 'syncing'

export interface PortalStatusRowProps {
  name: string
  slug: PortalRowSlug
  status: PortalRowStatus
  activeListings?: number
  lastSync?: string
  errorMessage?: string
}

export interface PortalStatusRowEmits {
  (e: 'sync', slug: string): void
  (e: 'configure', slug: string): void
}
