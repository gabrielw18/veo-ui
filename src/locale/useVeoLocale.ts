import { inject, type App, type InjectionKey } from 'vue'

import { ptBR } from './ptBR'

import type { DeepPartial, VeoMessageKey, VeoMessages } from './messages'

export const VEO_LOCALE_KEY: InjectionKey<VeoMessages> = Symbol('veo-locale')

/** Deep-merge raso de um override parcial sobre um bundle base. */
export function mergeMessages(base: VeoMessages, over: DeepPartial<VeoMessages>): VeoMessages {
  const out = structuredClone(base)
  for (const group of Object.keys(over) as (keyof VeoMessages)[]) {
    Object.assign(out[group], over[group])
  }
  return out
}

/** Plugin: app.use(VeoUI, { locale: ptBR }). Sem locale → ptBR. */
export const VeoUI = {
  install(app: App, options?: { locale?: VeoMessages }) {
    app.provide(VEO_LOCALE_KEY, options?.locale ?? ptBR)
  },
}

export function useVeoLocale() {
  const messages = inject(VEO_LOCALE_KEY, ptBR) // fallback embutido = ptBR
  function t(key: VeoMessageKey, params?: Record<string, string | number>): string {
    const raw = key.split('.').reduce<unknown>(
      (o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined),
      messages,
    )
    const str = typeof raw === 'string' ? raw : key
    return params ? str.replace(/\{(\w+)\}/g, (_, p: string) => String(params[p] ?? `{${p}}`)) : str
  }
  return { t, messages }
}
