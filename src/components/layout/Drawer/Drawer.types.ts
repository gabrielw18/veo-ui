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
}

export interface DrawerEmits {
  (e: 'update:modelValue', value: boolean): void
  (e: 'close'): void
  (e: 'open'): void
}
