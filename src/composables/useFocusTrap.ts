import { onBeforeUnmount, type Ref } from 'vue'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

export function useFocusTrap(containerRef: Ref<HTMLElement | null>) {
  let previousFocus: HTMLElement | null = null

  function getFocusable(): HTMLElement[] {
    if (!containerRef.value) return []
    return Array.from(containerRef.value.querySelectorAll<HTMLElement>(FOCUSABLE))
  }

  function trap(event: KeyboardEvent) {
    if (event.key !== 'Tab') return

    const focusable = getFocusable()
    if (!focusable.length) return

    const first = focusable[0]
    const last  = focusable[focusable.length - 1]

    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault()
        last.focus()
      }
    } else {
      if (document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  }

  function activate() {
    previousFocus = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', trap)

    requestAnimationFrame(() => {
      const focusable = getFocusable()
      if (focusable.length) focusable[0].focus()
    })
  }

  function deactivate() {
    document.removeEventListener('keydown', trap)
    previousFocus?.focus()
    previousFocus = null
  }

  onBeforeUnmount(deactivate)

  return { activate, deactivate }
}
