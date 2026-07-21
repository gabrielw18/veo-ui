export type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom'
export type DrawerSize = 'sm' | 'md' | 'lg' | 'full'

export interface DrawerProps {
  modelValue: boolean
  title?: string
  caption?: string
  placement?: DrawerPlacement
  size?: DrawerSize
  hideHeader?: boolean
  hideClose?: boolean
  noCloseOnBackdrop?: boolean
  noCloseOnEsc?: boolean
  /** Bloqueia fechar (ESC, backdrop, botão X) e mostra overlay com spinner. */
  loading?: boolean
}

export interface DrawerEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
  (e: 'open'): void
}
