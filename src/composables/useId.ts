/**
 * useId — gera IDs únicos para acessibilidade
 * Polyfill para Vue < 3.5 (que tem useId nativo).
 * Se Vue >= 3.5, importar diretamente de 'vue'.
 */
import { getCurrentInstance } from 'vue'

let counter = 0

export function useVeoId(prefix = 'veo'): string {
  const instance = getCurrentInstance()
  const uid = instance?.uid ?? ++counter
  return `${prefix}-${uid}`
}
