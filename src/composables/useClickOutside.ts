import { onBeforeUnmount, onMounted, type Ref } from 'vue'

export function useClickOutside(
  target: Ref<HTMLElement | null>,
  handler: (event: MouseEvent) => void,
) {
  function onClick(event: MouseEvent) {
    if (!target.value) return
    if (!target.value.contains(event.target as Node)) {
      handler(event)
    }
  }

  onMounted(() => document.addEventListener('mousedown', onClick))
  onBeforeUnmount(() => document.removeEventListener('mousedown', onClick))
}
