import { ref } from 'vue'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ToastItem {
  id:       string
  title:    string
  message?: string
  variant:  ToastVariant
  duration: number
}

const toasts = ref<ToastItem[]>([])

let counter = 0

function add(options: Omit<ToastItem, 'id'>) {
  const id = `toast-${++counter}`
  toasts.value.push({ ...options, id })

  if (options.duration > 0) {
    setTimeout(() => remove(id), options.duration)
  }
}

function remove(id: string) {
  const index = toasts.value.findIndex((t) => t.id === id)
  if (index !== -1) toasts.value.splice(index, 1)
}

export function useToast() {
  function info(title: string, message?: string, duration = 4000) {
    add({ title, message, variant: 'info', duration })
  }

  function success(title: string, message?: string, duration = 4000) {
    add({ title, message, variant: 'success', duration })
  }

  function warning(title: string, message?: string, duration = 5000) {
    add({ title, message, variant: 'warning', duration })
  }

  function error(title: string, message?: string, duration = 6000) {
    add({ title, message, variant: 'error', duration })
  }

  return { toasts, info, success, warning, error, remove }
}
