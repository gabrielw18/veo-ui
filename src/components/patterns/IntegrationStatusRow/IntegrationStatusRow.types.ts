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
  /** Segunda linha descritiva (fica acima de lastSyncLabel quando presente). */
  description?: string
  /** Mostra um toggle de ativação na linha (à esquerda das ações). */
  showToggle?: boolean
  /** Estado do toggle (v-model:enabled). */
  enabled?: boolean
  /** aria-label do toggle. */
  toggleLabel?: string
  /** Sobrescreve o texto do badge de status (i18n); a variante/cor segue `status`. */
  statusLabel?: string
  /** Esconde o botão de sync — para linhas cuja única ação é configurar (ex.: módulo, que não tem "sincronizar" avulso). */
  hideSync?: boolean
  /** Desabilita o toggle da linha (ex.: persistência em andamento). */
  toggleDisabled?: boolean
}

export interface IntegrationStatusRowEmits {
  (e: 'sync', slug?: string): void
  (e: 'configure', slug?: string): void
  (e: 'toggle', value: boolean, slug?: string): void
}
