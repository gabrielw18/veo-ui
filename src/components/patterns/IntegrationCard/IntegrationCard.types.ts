export type IntegrationStatus = 'active' | 'error' | 'inactive' | 'syncing'

export interface IntegrationPrimaryStat {
  value: string | number
  label: string
}

export interface IntegrationCardProps {
  name: string
  slug?: string
  status: IntegrationStatus
  primaryStat?: IntegrationPrimaryStat
  lastSyncLabel?: string
  errorMessage?: string
  syncLabel?: string
  configureLabel?: string
}

export interface IntegrationCardEmits {
  (e: 'configure'): void
  (e: 'sync'): void
}
