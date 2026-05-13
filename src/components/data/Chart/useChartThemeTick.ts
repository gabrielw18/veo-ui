import { onMounted, onUnmounted, ref } from 'vue'

/** Recomputa dados/opções do gráfico quando o tema (`data-theme` / `class` no `<html>`) muda. */
export function useChartThemeTick() {
  const tick = ref(0)
  let mo: MutationObserver | undefined

  onMounted(() => {
    if (typeof document === 'undefined') return
    const el = document.documentElement
    mo = new MutationObserver(() => {
      tick.value += 1
    })
    mo.observe(el, { attributes: true, attributeFilter: ['data-theme', 'class'] })
  })

  onUnmounted(() => {
    mo?.disconnect()
  })

  return tick
}
