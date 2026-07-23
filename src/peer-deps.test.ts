/// <reference types="vite/client" />
import { describe, it, expect } from 'vitest'

/**
 * Todo pacote externo importado por `src/` tem que estar declarado como peer.
 *
 * Guarda contra a classe de bug que o `@tiptap/html` produziu: o pacote estava
 * só em `devDependencies`, então o build passava, o Storybook rodava e o teste
 * passava — mas quem instalasse os peers documentados e importasse
 * `VeoRichText` tomava falha de resolução, porque nenhum dos outros `@tiptap/*`
 * traz o `@tiptap/html` junto. Instalado localmente ≠ instalado no consumidor.
 *
 * `dependencies` também vale (essas o npm instala junto com o pacote).
 */
const sources = import.meta.glob('/src/**/*.{ts,vue}', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const pkgRaw = Object.values(
  import.meta.glob('/package.json', { query: '?raw', import: 'default', eager: true }) as Record<string, string>,
)[0] as string

const pkg = JSON.parse(pkgRaw) as {
  peerDependencies?: Record<string, string>
  dependencies?: Record<string, string>
}

const IMPORT_RE = /(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g

/** `@escopo/pacote/subpath` → `@escopo/pacote`; `pacote/sub` → `pacote`. */
function packageName(specifier: string): string {
  const parts = specifier.split('/')
  return specifier.startsWith('@') ? parts.slice(0, 2).join('/') : (parts[0] ?? specifier)
}

function isBareImport(specifier: string): boolean {
  return !specifier.startsWith('.') && !specifier.startsWith('/') && !specifier.startsWith('@/')
}

// Só o que roda no consumidor: arquivos de teste e stories não vão para o dist.
// `hardcodedStrings.ts` também entra aqui: é tooling do próprio guard de i18n
// (usa `@vue/compiler-sfc`/`@vue/compiler-core` só para parsear os SFCs em
// tempo de teste), não é reexportado por `src/index.ts` e não vai para o dist
// publicado — então seus imports não precisam estar em `dependencies`.
const RUNTIME_ONLY = /(\.(test|stories)\.ts|\/hardcodedStrings\.ts)$/

describe('imports externos declarados como peer/dependency', () => {
  it('nenhum pacote importado por src/ fica de fora do package.json', () => {
    const declared = new Set([
      ...Object.keys(pkg.peerDependencies ?? {}),
      ...Object.keys(pkg.dependencies ?? {}),
    ])
    const missing = new Set<string>()

    for (const [path, src] of Object.entries(sources)) {
      if (RUNTIME_ONLY.test(path)) continue
      for (const match of src.matchAll(IMPORT_RE)) {
        const specifier = match[1]
        if (specifier === undefined || !isBareImport(specifier)) continue
        const name = packageName(specifier)
        if (declared.has(name)) continue
        missing.add(`${name} (em ${path})`)
      }
    }

    expect([...missing]).toEqual([])
  })
})
