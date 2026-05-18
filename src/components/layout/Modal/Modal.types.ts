export type ModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

export interface ModalProps {
  modelValue: boolean
  title?: string
  caption?: string
  size?: ModalSize
  hideHeader?: boolean
  hideClose?: boolean
  noCloseOnBackdrop?: boolean
  noCloseOnEsc?: boolean
  scrollable?: boolean
  /** Bloqueia fechar (ESC, backdrop, botão X) e mostra overlay com spinner. */
  loading?: boolean
}

export interface ModalEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
  (e: 'open'): void
}
