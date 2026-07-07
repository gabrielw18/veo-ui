export type ConnectionChipStatus = 'ok' | 'error' | 'warning'

export interface ConnectionChipProps {
  label: string
  status?: ConnectionChipStatus
  /** Shows a trailing warning icon indicating a missing OAuth scope. */
  missingScope?: boolean
  /** Title/aria-label text for the missing-scope warning icon. */
  scopeHint?: string
}
