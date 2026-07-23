/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest'

import baseline from './hardcoded-strings-baseline.json'
import { findHardcodedStrings, type Violation } from './hardcodedStrings'

// import.meta.glob (built-in do Vite/Vitest) — o projeto não tem @types/node,
// então node:fs quebraria o type-check. glob eager + raw resolve em build time.
const files = import.meta.glob('/src/components/**/*.vue', {
  query: '?raw', import: 'default', eager: true,
}) as Record<string, string>

/** Chave estável de uma violação: arquivo + texto. */
function chave(v: { file: string; text: string }): string {
  return `${v.file} :: ${v.text}`
}

const baselineSet = new Set((baseline as Array<{ file: string; text: string }>).map(chave))

// Todas as violações atuais do repo.
const atuais: Violation[] = []
for (const [path, src] of Object.entries(files)) {
  // normaliza o path do glob (/src/...) para o formato do baseline (src/...)
  const rel = path.replace(/^\//, '')
  for (const v of findHardcodedStrings(src, rel)) atuais.push(v)
}
const atuaisSet = new Set(atuais.map(chave))

describe('guard de texto cravado (heurística + baseline)', () => {
  it('nenhuma violação NOVA fora do baseline', () => {
    const novas = atuais.filter(v => !baselineSet.has(chave(v)))
    expect(
      novas.map(chave),
      `texto de UI cravado novo (migre para t() ou, se legítimo, justifique):\n${novas.map(chave).join('\n')}`,
    ).toEqual([])
  })

  it('o baseline só encolhe: nenhuma entrada morta', () => {
    // Uma entrada do baseline que não existe mais foi corrigida — remova-a do JSON.
    const mortas = [...baselineSet].filter(k => !atuaisSet.has(k))
    expect(
      mortas,
      `entradas do baseline já corrigidas — remova do hardcoded-strings-baseline.json:\n${mortas.join('\n')}`,
    ).toEqual([])
  })
})
