/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest'

// Labels EN voltados ao usuário que NÃO podem mais existir cravados em componentes.
const BANNED = [
  "'Active'", "'Sync error'", "'Inactive'", "'Syncing'",
  "'New'", "'Won'", "'Lost'", "'Pending'", "'Draft'", "'Archived'",
  '"Sync integration"', '"Configure integration"',
]

// import.meta.glob (built-in do Vite/Vitest) em vez de node:fs + node:path: o
// projeto não tem @types/node como devDependency (pnpm isola deps transitivos
// de outros pacotes), então imports `node:fs`/`node:path` quebram
// `vue-tsc --noEmit` (TS2307). glob eager + raw resolve os arquivos em build
// time sem exigir tipos de Node.
const files = import.meta.glob('/src/components/**/*.vue', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

describe('no hardcoded user-facing EN strings in components', () => {
  it('nenhum label EN da denylist reaparece', () => {
    const offenders: string[] = []
    for (const [path, src] of Object.entries(files)) {
      for (const bad of BANNED) if (src.includes(bad)) offenders.push(`${path} :: ${bad}`)
    }
    expect(offenders, `strings EN hardcoded encontradas:\n${offenders.join('\n')}`).toEqual([])
  })
})
