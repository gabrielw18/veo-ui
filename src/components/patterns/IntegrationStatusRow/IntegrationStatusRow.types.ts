import type { IntegrationPrimaryStat } from '../IntegrationCard/IntegrationCard.types'

export type IntegrationRowStatus = 'active' | 'error' | 'inactive' | 'syncing'

export interface IntegrationStatusRowProps {
  name: string
  slug?: string
  status: IntegrationRowStatus
  primaryStat?: IntegrationPrimaryStat
  lastSyncLabel?: string
  errorMessage?: string
  icon?: string
}

export interface IntegrationStatusRowEmits {
  (e: 'sync', slug?: string): void
  (e: 'configure', slug?: string): void
}
