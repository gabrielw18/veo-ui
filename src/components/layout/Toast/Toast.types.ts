export type ToastVariant = 'info' | 'success' | 'warning' | 'error'
export type ToastPlacement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center'

export interface ToastProviderProps {
  placement?: ToastPlacement
}
