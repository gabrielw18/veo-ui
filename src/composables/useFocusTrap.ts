import { onBeforeUnmount, type Ref } from 'vue'

const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ')

const FOCUS_OPTS: FocusOptions = { preventScroll: true }

export function useFocusTrap(containerRef: Ref<HTMLElement | null>) {
  let previousFocus: HTMLElement | null = null

  function getFocusable(): HTMLElement[] {
    if (!containerRef.value) return []
    const root = containerRef.value
    return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
      const inertHost = el.closest('[inert]')
      if (!inertHost) return true
      return !root.contains(inertHost)
    })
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
        last.focus(FOCUS_OPTS)
      }
    } else {
      if (document.activeElement === last) {
        event.preventDefault()
        first.focus(FOCUS_OPTS)
      }
    }
  }

  function activate() {
    previousFocus = document.activeElement as HTMLElement | null
    document.addEventListener('keydown', trap)

    requestAnimationFrame(() => {
      const focusable = getFocusable()
      if (focusable.length) focusable[0].focus(FOCUS_OPTS)
    })
  }

  function deactivate() {
    document.removeEventListener('keydown', trap)
    previousFocus?.focus(FOCUS_OPTS)
    previousFocus = null
  }

  onBeforeUnmount(deactivate)

  return { activate, deactivate }
}
